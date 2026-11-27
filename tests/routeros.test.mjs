import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { ROOT } from './helpers.mjs';

const read = (relative) => readFile(path.join(ROOT, relative), 'utf8');

// Same comment handling as scripts/check-rsc.mjs: keep strings, drop `#`
// comments so documentation examples cannot trip the read-only assertions.
function stripComments(text) {
  let out = '';
  let inString = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inString) {
      out += c;
      if (c === '\\') {
        if (i + 1 < text.length) out += text[++i];
        continue;
      }
      if (c === '"') inString = false;
      continue;
    }
    if (c === '"') {
      inString = true;
      out += c;
      continue;
    }
    if (c === '#') {
      while (i < text.length && text[i] !== '\n') i++;
      out += '\n';
      continue;
    }
    out += c;
  }
  return out;
}

const CONFIG_GLOBALS = [
  'ebName', 'ebTimeZone', 'ebBridge', 'ebWan', 'ebGw', 'ebNet', 'ebPrefix',
  'ebHsProfile', 'ebPoolName', 'ebDnsName', 'ebDns', 'ebAllowPap', 'ebApiUser', 'ebApiPass',
  'ebApiAllow', 'ebAdminAllow', 'ebAdminLan', 'ebDhcpSnooping', 'ebArpReplyOnly',
  'ebAntiTether', 'ebBlockDoH', 'ebWeeklyReboot', 'ebWatchIp', 'ebDevHost',
  'ebLanPorts', 'ebShillingHosts', 'ebShillingAppHosts', 'ebPackages'
];

test('RouterOS self-test is read-only and does not modify router configuration', async () => {
  const script = await read('scripts/elbasha_selftest.rsc');
  const code = stripComments(script);

  assert.ok(script.length > 4000, 'self-test script is unexpectedly small');
  assert.match(script, /READ-ONLY/);

  // No menu-level write commands. The script only uses find/get on menus.
  assert.doesNotMatch(
    code,
    /^\s*\/(?:ip|ipv6|interface|system|queue|user|tool|certificate|file|log|radius|routing|snmp|ppp|port|disk|container)\s+(?:add|set|remove|reboot|reset|enable|disable|shutdown|export|import)\b/m,
    'self-test must not call a configuration-changing menu command'
  );
  assert.doesNotMatch(code, /\/system\s+reboot\b/, 'self-test must not reboot the router');
  assert.doesNotMatch(code, /:delay\b/, 'self-test must not delay or schedule work');
  assert.doesNotMatch(code, /:execute\b/, 'self-test must not execute external code');
  assert.doesNotMatch(code, /\/tool\s+fetch\b/, 'self-test must not download files');
  assert.doesNotMatch(code, /:import\b/, 'self-test must not import another script');
  assert.doesNotMatch(code, /:export\b/, 'self-test must not export configuration');
  assert.doesNotMatch(code, /\[:find\b/, 'self-test must not use the legacy :find helper');

  // Only the report counters may be written as globals.
  for (const match of code.matchAll(/:set\s+(eb[A-Za-z0-9]+)/g)) {
    assert.ok(
      ['ebSelfPass', 'ebSelfFail', 'ebSelfWarn'].includes(match[1]),
      `self-test writes unexpected global ${match[1]}`
    );
  }

  // Every turnkey global is read, never overwritten.
  for (const name of CONFIG_GLOBALS) {
    assert.ok(script.includes(`:global ${name}`), `self-test must read ${name}`);
    assert.doesNotMatch(
      code,
      new RegExp(`:set\\s+${name}\\b`),
      `self-test must not overwrite ${name}`
    );
  }

  // The only declared globals are the configuration inputs and report counters.
  const allowed = new Set([...CONFIG_GLOBALS, 'ebSelfPass', 'ebSelfFail', 'ebSelfWarn']);
  for (const match of code.matchAll(/:global\s+(eb[A-Za-z0-9]+)/g)) {
    assert.ok(allowed.has(match[1]), `unexpected global declaration ${match[1]}`);
  }
});

test('RouterOS self-test covers the turnkey contract and prints machine-readable results', async () => {
  const script = await read('scripts/elbasha_selftest.rsc');

  for (const marker of ['SELFTEST|PASS', 'SELFTEST|FAIL', 'SELFTEST|WARN', 'SELFTEST|SUMMARY']) {
    assert.ok(script.includes(marker), `missing ${marker}`);
  }

  const staticIds = [
    'ros-version', 'identity', 'timezone', 'ntp',
    'bridge', 'bridge-arp', 'dhcp-snooping', 'lan-list', 'gateway', 'dhcp-pool', 'dhcp-server', 'dhcp-pool-link', 'rogue-dhcp',
    'dns', 'dns-remote',
    'hotspot-server', 'hotspot-profile', 'hotspot-profile-link', 'hotspot-address', 'hotspot-dns-name',
    'login-chap', 'login-cookie', 'login-pap',
    'firewall', 'fw-established', 'fw-invalid', 'fw-wan-management', 'fw-hotspot-management',
    'fw-lan-admin', 'fw-remote-admin', 'fw-api', 'fw-wan-default',
    'fw-order-wan', 'fw-order-api', 'fw-order-lan',
    'mangle-ttl', 'fw-doh', 'address-lists',
    'api-plain', 'api-ssl', 'api-cert', 'api-allow', 'api-certificate', 'api-group',
    'api-user', 'api-user-group', 'api-user-address',
    'queue-count', 'scheduler-reboot', 'watchdog', 'watchdog-address'
  ];
  for (const id of staticIds) {
    assert.ok(script.includes(`id="${id}"`), `missing check id ${id}`);
  }

  for (const prefix of [
    'bridge-port-', 'package-', 'walled-garden-', 'walled-garden-ip-',
    'fw-duplicate-', 'nat-', 'queue-type-', 'queue-tree-', 'scheduler-', 'script-', 'dns-'
  ]) {
    assert.ok(script.includes(`id=("${prefix}"`), `missing dynamic check ${prefix}`);
  }

  // The self-test must not silently pass a check it could not perform.
  assert.match(script, /id="ros-version"[\s\S]{0,200}kind="FAIL"/);
  assert.match(script, /id="bridge"[\s\S]{0,200}kind="FAIL"/);
});

test('RouterOS self-test keeps CHAP first and PAP opt-in', async () => {
  const script = await read('scripts/elbasha_selftest.rsc');
  const code = stripComments(script);

  assert.match(script, /:local allowPap false/, 'PAP default must be false');
  assert.doesNotMatch(code, /:global\s+ebAllowPap\s+true/, 'self-test must not force PAP on');
  assert.match(script, /needle="http-chap"/);
  assert.match(script, /needle="http-pap"/);

  // allowPap=true but no http-pap -> FAIL.
  assert.match(
    script,
    /:if \(\$allowPap = true\) do=\{\s*:if \(\[\$hasToken haystack=\$loginBy needle="http-pap"\] = false\) do=\{\s*\$emit kind="FAIL"/,
    'PAP requested but missing must fail'
  );
  // allowPap=false but http-pap present -> FAIL.
  assert.match(
    script,
    /:if \(\[\$hasToken haystack=\$loginBy needle="http-pap"\] = true\) do=\{\s*\$emit kind="FAIL"/,
    'PAP present while disabled must fail'
  );
});

test('RouterOS self-test enforces least-privilege API policy and safe DNS logic', async () => {
  const script = await read('scripts/elbasha_selftest.rsc');

  assert.match(script, /:local apiWanted \(\(\[:len \$apiPass\] >= 12\) && \(\[:len \$apiAllow\] > 0\)\)/);
  assert.match(script, /:foreach p in=\{"api";"read";"write"\} do=\{/);
  assert.match(script, /:foreach p in=\{"full";"policy";"sensitive";"reboot";"romon";"sniff";"test";"ftp";"password";"web";"winbox";"ssh";"local";"telnet"\} do=\{/);
  assert.match(script, /\[\$hasToken haystack=\$pol needle=\$p\] = false/);
  assert.match(script, /\[\$hasToken haystack=\$pol needle=\$p\] = true/);

  // Multi-value RouterOS properties may be arrays; compare token lists safely.
  assert.match(script, /:local listDisplay do=\{/);
  assert.match(script, /:local listEquals do=\{/);
  assert.match(script, /\[\$listEquals left=\$avail right=\$apiAllow\] = true/);
  assert.match(script, /\[\$listEquals left=\$ua right=\$apiAllow\] = true/);

  // A missing DNS server must FAIL, not PASS.
  assert.match(
    script,
    /:if \(\$found = false\) do=\{\s*\$emit kind="FAIL" id=\("dns-" \. \$s\)/,
    'missing DNS server must fail'
  );

  // WAN management ports are compared as tokens, not by substring.
  assert.match(script, /:local dpTokens \[:toarray \$dpRaw\]/);
  assert.match(script, /:if \(\[:tostr \$t\] = \[:tostr \$port\]\) do=\{ :set found true \}/);
});

test('RouterOS self-test and validation docs contain no committed secrets or false execution claims', async () => {
  const script = await read('scripts/elbasha_selftest.rsc');
  const docs = await read('docs/ROUTEROS-VALIDATION.md');

  assert.doesNotMatch(script, /:local apiPass "[^"]+"/, 'API password must default to empty');
  assert.doesNotMatch(script, /\bpassword\s*=\s*"[^"$]/, 'literal password found');
  assert.doesNotMatch(script, /\b(?:ghp_|github_pat_|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})/, 'secret-looking token found');

  assert.match(docs, /elbasha_selftest\.rsc/);
  assert.match(docs, /SELFTEST\|SUMMARY/);
  assert.match(docs, /CHR/);
  assert.match(docs, /QEMU/);
  assert.match(docs, /لم يُنفَّذ/, 'docs must state that CHR/router execution was not performed');
  assert.match(docs, /فحص ساكن/, 'docs must label the verification as static');
  assert.doesNotMatch(docs, /تم اختبار السكربت على راوتر حقيقي/, 'docs must not claim real-router execution');
});

test('package scripts wire the RouterOS self-test into check and static tests', async () => {
  const pkg = JSON.parse(await read('package.json'));

  assert.match(pkg.scripts['check:rsc'], /elbasha_turnkey\.rsc/);
  assert.match(pkg.scripts['check:rsc'], /elbasha_selftest\.rsc/);
  assert.equal(pkg.scripts['test:routeros'], 'node --test --test-reporter=spec tests/routeros.test.mjs');
  assert.match(pkg.scripts['test:static'], /tests\/static\.test\.mjs/);
  assert.match(pkg.scripts['test:static'], /tests\/routeros\.test\.mjs/);
  assert.match(pkg.scripts.check, /check:rsc/);
  assert.match(pkg.scripts.check, /test:static/);
});

test('check:rsc accepts the turnkey and self-test scripts', () => {
  const output = execFileSync(
    process.execPath,
    ['scripts/check-rsc.mjs', 'scripts/elbasha_turnkey.rsc', 'scripts/elbasha_selftest.rsc'],
    { cwd: ROOT, encoding: 'utf8' }
  );
  assert.match(output, /elbasha_turnkey\.rsc \(syntax \+ security\)/);
  assert.match(output, /elbasha_selftest\.rsc/);
});
