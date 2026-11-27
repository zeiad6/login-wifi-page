#!/usr/bin/env node
// Structural + security validator for RouterOS .rsc files.
//
// The structural pass catches the typos that make /import fail: unbalanced
// {} [] () and unterminated "..." strings. It understands \-continued lines,
// # comments, and \" escapes inside strings.
//
// The security pass is deliberately conservative and only runs for the
// ElBasha turnkey script. It enforces the security invariants that are easy to
// lose during a refactor: PAP off by default, no WAN management, no management
// from hotspot clients, least-privilege API, no secrets in the repo, unused
// services disabled, and idempotent cleanup before re-adding rules.
//
// Usage: node scripts/check-rsc.mjs <file.rsc> [more.rsc ...]
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function stripComments(text) {
  let out = '';
  let inStr = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inStr) {
      out += c;
      if (c === '\\') {
        if (i + 1 < text.length) out += text[++i];
        continue;
      }
      if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') {
      inStr = true;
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

async function structuralCheck(file) {
  const text = await readFile(file, 'utf8');
  const lines = text.split('\n');
  const depth = { '[': 0, '{': 0, '(': 0 };
  const close = { ']': '[', '}': '{', ')': '(' };
  const problems = [];
  let buf = '', start = 0;

  lines.forEach((line, i) => {
    const lineNo = i + 1;
    if (!buf && line.trimStart().startsWith('#')) return; // whole-line comment
    if (!buf) start = lineNo;
    // backslash line continuation (but not an escaped backslash)
    if (line.endsWith('\\') && !line.endsWith('\\\\')) { buf += line.slice(0, -1); return; }
    buf += line;

    let inStr = false;
    for (let j = 0; j < buf.length; j++) {
      const c = buf[j];
      if (inStr) {
        if (c === '\\') { j++; continue; }   // skip escaped char (\" \\)
        if (c === '"') inStr = false;
        continue;
      }
      if (c === '"') { inStr = true; continue; }
      if (c === '[' || c === '{' || c === '(') depth[c]++;
      else if (close[c]) {
        depth[close[c]]--;
        if (depth[close[c]] < 0) { problems.push(`line ${start}: unexpected '${c}'`); depth[close[c]] = 0; }
      }
    }
    if (inStr) problems.push(`line ${start}: unterminated string`);
    buf = '';
  });

  for (const [open, n] of Object.entries(depth)) {
    if (n > 0) problems.push(`${n} unclosed '${open}'`);
  }
  return { problems, text };
}

async function securityCheck(file, text) {
  const code = stripComments(text);
  const problems = [];
  const need = (needle, message) => { if (!code.includes(needle)) problems.push(message); };
  const forbid = (re, message) => { if (re.test(code)) problems.push(message); };

  // Defaults must be security-first. The operator can opt in inside block 0.
  need(':global ebAllowPap false', 'PAP must default to false');
  need(':global ebDisableIpv6 true', 'IPv6 must be disabled by default');
  need(':global ebDisableInsecureServices true', 'insecure services must be disabled by default');
  need(':global ebDisableUnusedServices true', 'unused services must be disabled by default');
  need(':global ebAllowMacWinbox false', 'MAC Winbox must be disabled by default');
  need(':global ebAllowNeighborDiscovery false', 'neighbor discovery must be disabled by default');
  need(':global ebUseMinified false', 'ebUseMinified must be defined in block 0');
  need(':global ebAdminAllow ""', 'WAN admin must default to closed');
  need(':global ebAdminLan ""', 'hotspot admin must default to closed');
  need(':global ebApiPass ""', 'API password must default to empty');
  need(':global ebApiUser "shilling-api"', 'API user must not default to admin');

  // No secrets or weak credentials in the repository.
  forbid(/:global\s+ebApiPass\s+"[^"]+"/, 'API password must not be committed');
  forbid(/:global\s+ebApiUser\s+"admin"/, 'API user must not be the built-in admin');
  forbid(/\bpassword\s*=\s*"[^"$]/, 'literal password found in the script');
  forbid(/\b(?:ghp_|github_pat_|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})/, 'secret-looking token found');
  forbid(/:global\s+eb(?:Admin|Api)Pass\s+"[^"]+"/, 'credential must not be committed');

  // Input validation before touching the configuration.
  need(':if ([:pick $ebRepo 0 8] != "https://")', 'theme repository must require HTTPS');
  need(':if ([:typeof [:find $ebRef ".."]] = "num"', 'ebRef must reject ..');
  need(':if ([:typeof [:find $ebHtmlDir ".."]] = "num")', 'ebHtmlDir must reject ..');
  need(':if ([:typeof [:toip $ebGw]] != "ip")', 'ebGw must be validated');
  need(':if ([:typeof [:toip $ebNet]] != "ip")', 'ebNet must be validated');
  need(':if ([:typeof [:tonum $ebPrefix]] != "num")', 'ebPrefix must be numeric');
  need(':foreach v in={$ebAdminAllow;$ebAdminLan;$ebApiAllow}', 'admin/API prefixes must be validated');
  need(':local poolDash [:find $ebPoolRange "-"]', 'DHCP pool range must be validated');
  need(':if ($ebApiUser = "admin")', 'API user must not be admin');
  need(':if ($ebApiOwned && [:len $ebApiPass] >= 12 && [:len $ebApiAllow] > 0)', 'API user requires a 12+ char password, an allow-list and a non-conflicting account');
  need('already exists outside this project; API setup skipped', 'API setup must not overwrite an unrelated existing user');
  need(':if ([:len $ebApiPass] > 0 and [:len $ebApiUser] = 0)', 'API user name must be present when a password is set');
  forbid(/set \[find where name="eb-pcq-(?:down|up)"\] kind=pcq/, 'queue type kind must not be changed after creation');
  need('pcq-classifier=dst-address pcq-rate=0', 'download PCQ tuning is missing');
  need('pcq-classifier=src-address pcq-rate=0', 'upload PCQ tuning is missing');

  // Least-privilege API and encrypted API only.
  need('policy=api,read,write', 'API group must be least-privilege (api,read,write)');
  forbid(/policy=full\b/, 'full policy found');
  forbid(/policy=api,read,write,[^\n]+/, 'API group has extra policy');
  need('available-from=$ebApiAllow', 'API-SSL must be restricted to the payment server');
  need(':do { /ip service set api disabled=yes } on-error={}', 'plaintext API must be disabled');
  need(':if ([:len $ebApiAllow] = 0) do={', 'API-SSL must be disabled when unused');
  need(':do { /ip service set api-ssl disabled=yes } on-error={}', 'API-SSL must have a disable path');

  // Management exposure.
  need('add chain=input in-interface=$ebWan action=drop', 'WAN input must have a default drop');
  need('dst-port=8291,22,23,21,8728,8729,80,443 action=drop', 'management ports must be dropped from WAN');
  need('add chain=input in-interface=$ebBridge src-address=($ebNet . "/" . $ebPrefix) protocol=tcp', 'hotspot clients must be blocked from management');
  need('action=accept comment="ElBasha: LAN admin from trusted address"', 'LAN admin allow rule is missing');
  need('action=drop comment="ElBasha: no management from hotspot clients"', 'hotspot management drop rule is missing');
  need('action=accept comment="ElBasha: remote admin from trusted address"', 'remote admin allow rule is missing');
  need(':do { /tool mac-server set allowed-interface-list=none } on-error={}', 'MAC Telnet must be disabled');
  need(':do { /tool mac-server mac-winbox set allowed-interface-list=none } on-error={}', 'MAC Winbox must default to none');
  need(':do { /tool mac-server ping set enabled=no } on-error={}', 'MAC ping must be disabled');
  need(':do { /ip neighbor discovery-settings set discover-interface-list=none } on-error={}', 'neighbor discovery must default to none');
  need(':do { /ipv6 settings set disable-ipv6=yes } on-error={}', 'IPv6 must be disabled when requested');
  for (const line of code.split('\n')) {
    if (line.includes('in-interface=$ebWan') && line.includes('action=accept') &&
        /dst-port=[^\n]*(?:^|[, ])(?:8291|22|23|21|8728|8729|80|443)(?:[, ]|$)/.test(line) &&
        !line.includes('src-address=')) {
      problems.push('unrestricted WAN management accept rule found');
    }
  }

  // Unused services.
  need(':do { /ip cloud set ddns-enabled=no update-time=no } on-error={}', 'Cloud DDNS must be disabled');
  need(':do { /ip cloud set back-to-home-vpn=revoked-and-disabled } on-error={}', 'Back To Home must be disabled');
  need(':do { /tool bandwidth-server set enabled=no } on-error={}', 'bandwidth server must be disabled');
  need(':do { /ip upnp set enabled=no } on-error={}', 'UPnP must be disabled');
  need(':do { /ip socks set enabled=no } on-error={}', 'SOCKS must be disabled');
  need(':do { /snmp set enabled=no } on-error={}', 'SNMP must be disabled');
  need(':do { /ip proxy set enabled=no } on-error={}', 'proxy must be disabled');
  need(':do { /ip ssh set strong-crypto=yes } on-error={}', 'SSH strong crypto must be enabled');
  need(':do { /user settings set minimum-password-length=12 } on-error={}', 'password length policy must be 12+');

  // PAP is an explicit opt-in and CHAP stays first.
  need(':global ebLoginBy "http-chap,cookie"', 'CHAP must be the default login method');
  need(':if ($ebAllowPap) do={ :set ebLoginBy "http-chap,http-pap,cookie" }', 'PAP must only be added conditionally');
  need('login-by=$ebLoginBy', 'hotspot profile must use the computed login-by');

  // dst-limit syntax is rate[/time],burst,mode. Putting /1m on the mode turns
  // it into an expire timeout and makes the rate 60x too permissive.
  need('dst-limit=($ebNewPerMin . "/1m," . $ebNewBurst . ",src-address")', 'dst-limit must use a per-minute rate');
  forbid(/dst-limit=\([^\n]*src-address\/1m/, 'dst-limit has /1m on the mode instead of the rate');

  // Admin password cannot be read back, but the warning must stay.
  need('SECURITY CHECK: make sure the admin account has a strong unique password', 'admin password warning is missing');

  // Download safety and idempotency.
  need('check-certificate=yes', 'theme downloads must verify TLS certificates');
  need('/ip firewall filter remove [find where comment~"^ElBasha:"]', 'filter cleanup must be idempotent');
  need('/ip firewall nat remove [find where comment~"^ElBasha:"]', 'NAT cleanup must be idempotent');
  need('/ip firewall mangle remove [find where comment~"^ElBasha:"]', 'mangle cleanup must be idempotent');
  if (!/:?\/queue tree\s*\nremove \[find where comment~"\^ElBasha:"\]/.test(code)) {
    problems.push('queue cleanup must be idempotent');
  }
  need('/ip hotspot walled-garden remove [find where comment~"^ElBasha:"]', 'walled-garden cleanup must be idempotent');
  need('/ip hotspot walled-garden ip remove [find where comment~"^ElBasha:"]', 'walled-garden IP cleanup must be idempotent');
  need('/ip firewall address-list remove [find where list="eb-trusted" and comment~"^ElBasha:"]', 'trusted list cleanup must be idempotent');
  need(':foreach s in={"eb-backup";"eb-cleanup";"eb-weekly-reboot"}', 'scheduler cleanup must target exact names');

  // Walled-garden v7 matcher and no CDN dependency.
  need('/ip hotspot walled-garden ip add dst-host=$h action=accept', 'walled-garden IP must use dst-host');
  forbid(/:global\s+ebDevHost\s+"https?:\/\//, 'developer host must be a host, not a URL');

  // Rule order: accepts must precede the broad WAN drop; admin accept must
  // precede the hotspot-client drop; the WAN default drop must be last.
  const apiAccept = code.indexOf('add chain=input src-address=$ebApiAllow protocol=tcp dst-port=8729 action=accept');
  const wanMgmtDrop = code.indexOf('dst-port=8291,22,23,21,8728,8729,80,443 action=drop');
  const remoteAdmin = code.indexOf('action=accept comment="ElBasha: remote admin from trusted address"');
  const lanAdmin = code.indexOf('action=accept comment="ElBasha: LAN admin from trusted address"');
  const lanDrop = code.indexOf('action=drop comment="ElBasha: no management from hotspot clients"');
  const wanDefault = code.indexOf('add chain=input in-interface=$ebWan action=drop');
  if (apiAccept < 0 || wanMgmtDrop < 0 || apiAccept > wanMgmtDrop) {
    problems.push('API-SSL accept must come before the WAN management drop');
  }
  if (remoteAdmin < 0 || wanMgmtDrop < 0 || remoteAdmin > wanMgmtDrop) {
    problems.push('remote-admin accept must come before the WAN management drop');
  }
  if (lanAdmin < 0 || lanDrop < 0 || lanAdmin > lanDrop) {
    problems.push('LAN admin accept must come before the hotspot-client drop');
  }
  if (wanDefault < 0 || wanDefault < wanMgmtDrop) {
    problems.push('WAN default drop must come after the explicit WAN drops');
  }
  const afterDefault = code.slice(wanDefault);
  if (/in-interface=\$ebWan[^\n]*action=accept/.test(afterDefault)) {
    problems.push('WAN accept rule appears after the default WAN drop');
  }

  // Theme allow-list must match themes/ exactly.
  const themeLine = code.match(/:foreach t in=\{([^}]+)\} do=\{/);
  if (!themeLine) {
    problems.push('theme allow-list not found');
  } else {
    const listed = [...themeLine[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]).sort();
    const dirs = (await readdir(path.join(ROOT, 'themes'), { withFileTypes: true }))
      .filter((d) => d.isDirectory() && d.name !== 'fonts')
      .map((d) => d.name)
      .sort();
    if (JSON.stringify(listed) !== JSON.stringify(dirs)) {
      problems.push(`theme allow-list does not match themes/ (${listed.join(', ')} vs ${dirs.join(', ')})`);
    }
    const def = code.match(/:global ebTheme "([^"]+)"/);
    if (!def || !listed.includes(def[1])) problems.push('default ebTheme is not in the allow-list');
  }

  return problems;
}

let failed = false;
for (const file of process.argv.slice(2)) {
  const { problems, text } = await structuralCheck(file);
  const isTurnkey = path.basename(file) === 'elbasha_turnkey.rsc';
  if (isTurnkey) problems.push(...await securityCheck(file, text));
  if (problems.length) {
    failed = true;
    console.error(`✗ ${file}`);
    for (const p of problems) console.error(`    ${p}`);
  } else {
    console.log(`✓ ${file}${isTurnkey ? ' (syntax + security)' : ''}`);
  }
}
if (!process.argv[2]) { console.error('Usage: node scripts/check-rsc.mjs <file.rsc> ...'); process.exit(2); }
process.exit(failed ? 1 : 0);
