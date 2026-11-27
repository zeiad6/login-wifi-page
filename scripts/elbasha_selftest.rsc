# ==============================================================================
#  الباشا نت | EL BASHA NET — فحص ذاتي بعد التركيب (READ-ONLY)
#  RouterOS v7 فقط.
#
#  هذا السكربت لا يغيّر إعداد الراوتر: لا add ولا set ولا remove ولا reboot.
#  يقرأ الإعدادات الحالية ويطبع نتائج قابلة للقراءة الآلية:
#     SELFTEST|PASS|<id>|<detail>
#     SELFTEST|FAIL|<id>|<detail>
#     SELFTEST|WARN|<id>|<detail>
#     SELFTEST|SUMMARY|pass=<n>|fail=<n>|warn=<n>
#
#  طريقة التشغيل بعد استيراد elbasha_turnkey.rsc:
#     /import file-name=elbasha_selftest.rsc verbose=yes
#
#  المتغيرات العامة التي يضبطها سكربت التركيب تُقرأ إن وُجدت، وإلا تُستخدم
#  القيم الافتراضية المطابقة للبلوك 0. لا يُعاد كتابة أي متغير عام.
#
#  ملاحظة: الفحص لا يثبت أن الراوتر يوجّه الحركة فعلياً؛ إنه يتحقق من
#  الإعدادات التي أنشأها سكربت التركيب. اختبار المرور الحقيقي يحتاج عميلاً
#  متصلاً بالهوتسبوت، وهو موثق في docs/ROUTEROS-VALIDATION.md.
# ==============================================================================

# ---- قراءة إعدادات التركيب دون تعديلها ----
:global ebName
:local name "ElBasha-Net"
:if ([:typeof $ebName] != "nothing") do={ :set name $ebName }

:global ebTimeZone
:local timeZone "Asia/Aden"
:if ([:typeof $ebTimeZone] != "nothing") do={ :set timeZone $ebTimeZone }

:global ebBridge
:local bridge "bridge"
:if ([:typeof $ebBridge] != "nothing") do={ :set bridge $ebBridge }

:global ebWan
:local wan "ether1"
:if ([:typeof $ebWan] != "nothing") do={ :set wan $ebWan }

:global ebGw
:local gw "10.10.0.1"
:if ([:typeof $ebGw] != "nothing") do={ :set gw $ebGw }

:global ebNet
:local net "10.10.0.0"
:if ([:typeof $ebNet] != "nothing") do={ :set net $ebNet }

:global ebPrefix
:local prefix "22"
:if ([:typeof $ebPrefix] != "nothing") do={ :set prefix $ebPrefix }

:global ebHsProfile
:local hsProfile "ElBasha_Profile"
:if ([:typeof $ebHsProfile] != "nothing") do={ :set hsProfile $ebHsProfile }

:global ebPoolName
:local poolName "eb-pool"
:if ([:typeof $ebPoolName] != "nothing") do={ :set poolName $ebPoolName }

:global ebDnsName
:local dnsName "elbasha.net"
:if ([:typeof $ebDnsName] != "nothing") do={ :set dnsName $ebDnsName }

:global ebDns
:local dnsServers "94.140.14.15,94.140.15.16"
:if ([:typeof $ebDns] != "nothing") do={ :set dnsServers $ebDns }

:global ebAllowPap
:local allowPap false
:if ([:typeof $ebAllowPap] != "nothing") do={ :set allowPap $ebAllowPap }

:global ebApiUser
:local apiUser "shilling-api"
:if ([:typeof $ebApiUser] != "nothing") do={ :set apiUser $ebApiUser }

:global ebApiPass
:local apiPass ""
:if ([:typeof $ebApiPass] != "nothing") do={ :set apiPass $ebApiPass }

:global ebApiAllow
:local apiAllow ""
:if ([:typeof $ebApiAllow] != "nothing") do={ :set apiAllow $ebApiAllow }

:global ebAdminAllow
:local adminAllow ""
:if ([:typeof $ebAdminAllow] != "nothing") do={ :set adminAllow $ebAdminAllow }

:global ebAdminLan
:local adminLan ""
:if ([:typeof $ebAdminLan] != "nothing") do={ :set adminLan $ebAdminLan }

:global ebDhcpSnooping
:local dhcpSnooping true
:if ([:typeof $ebDhcpSnooping] != "nothing") do={ :set dhcpSnooping $ebDhcpSnooping }

:global ebArpReplyOnly
:local arpReplyOnly true
:if ([:typeof $ebArpReplyOnly] != "nothing") do={ :set arpReplyOnly $ebArpReplyOnly }

:global ebAntiTether
:local antiTether true
:if ([:typeof $ebAntiTether] != "nothing") do={ :set antiTether $ebAntiTether }

:global ebBlockDoH
:local blockDoH true
:if ([:typeof $ebBlockDoH] != "nothing") do={ :set blockDoH $ebBlockDoH }

:global ebWeeklyReboot
:local weeklyReboot true
:if ([:typeof $ebWeeklyReboot] != "nothing") do={ :set weeklyReboot $ebWeeklyReboot }

:global ebWatchIp
:local watchIp "8.8.8.8"
:if ([:typeof $ebWatchIp] != "nothing") do={ :set watchIp $ebWatchIp }

:global ebDevHost
:local devHost "zeidexlink.zeidexsoft.com"
:if ([:typeof $ebDevHost] != "nothing") do={ :set devHost $ebDevHost }

:global ebLanPorts
:local lanPorts {"ether2";"ether3";"ether4";"ether5"}
:if ([:typeof $ebLanPorts] != "nothing") do={ :set lanPorts $ebLanPorts }

:global ebShillingHosts
:local shillingHosts {"qtbbank.com";"*.qtbbank.com"}
:if ([:typeof $ebShillingHosts] != "nothing") do={ :set shillingHosts $ebShillingHosts }

:global ebShillingAppHosts
:local shillingAppHosts {"qtbbank.com";"ext.qtbbank.com"}
:if ([:typeof $ebShillingAppHosts] != "nothing") do={ :set shillingAppHosts $ebShillingAppHosts }

:global ebPackages
:local packages {{"eb-1M";"1M/1M"};{"eb-2M";"1M/2M"};{"eb-4M";"2M/4M"}}
:if ([:typeof $ebPackages] != "nothing") do={ :set packages $ebPackages }

# ---- عدّادات التقرير (متغيرات جلسة فقط، ليست إعداداً للراوتر) ----
:global ebSelfPass 0
:global ebSelfFail 0
:global ebSelfWarn 0

:local emit do={
    :global ebSelfPass
    :global ebSelfFail
    :global ebSelfWarn
    :if ($kind = "PASS") do={ :set ebSelfPass ($ebSelfPass + 1) }
    :if ($kind = "FAIL") do={ :set ebSelfFail ($ebSelfFail + 1) }
    :if ($kind = "WARN") do={ :set ebSelfWarn ($ebSelfWarn + 1) }
    :put ("SELFTEST|" . $kind . "|" . $id . "|" . $detail)
}

# Returns the position of a firewall filter id, or -1.
:local indexOf do={
    :local i 0
    :local found -1
    :foreach r in=[/ip firewall filter find] do={
        :if ($r = $target) do={ :set found $i }
        :set i ($i + 1)
    }
    :return $found
}

# Counts firewall filter rules that have exactly this comment.
:local countComment do={
    :local n 0
    :foreach r in=[/ip firewall filter find] do={
        :if ([/ip firewall filter get $r comment] = $comment) do={ :set n ($n + 1) }
    }
    :return $n
}

# True when a comma-separated list (or an array) contains an exact token.
:local hasToken do={
    :local hay $haystack
    :if ([:typeof $hay] != "array") do={ :set hay [:toarray $hay] }
    :foreach t in=$hay do={
        :if ($t = $needle) do={ :return true }
    }
    :return false
}

# Renders a value that RouterOS may return as a string or as an array.
:local listDisplay do={
    :local v $value
    :if ([:typeof $v] = "array") do={
        :local out ""
        :foreach t in=$v do={ :set out ($out . [:tostr $t] . ",") }
        :return $out
    }
    :return [:tostr $v]
}

# True when two comma-separated lists (or arrays) contain the same tokens.
:local listEquals do={
    :local a $left
    :local b $right
    :if ([:typeof $a] != "array") do={ :set a [:toarray $a] }
    :if ([:typeof $b] != "array") do={ :set b [:toarray $b] }
    :if ([:len $a] != [:len $b]) do={ :return false }
    :foreach t in=$a do={
        :local found false
        :foreach u in=$b do={
            :if ([:tostr $t] = [:tostr $u]) do={ :set found true }
        }
        :if ($found = false) do={ :return false }
    }
    :return true
}

# ==============================================================================
# 1) الإصدار والهوية والوقت
# ==============================================================================
:local ver [/system resource get version]
:if ([:pick $ver 0 1] = "7") do={
    $emit kind="PASS" id="ros-version" detail=("RouterOS " . $ver)
} else={
    $emit kind="FAIL" id="ros-version" detail=("expected RouterOS 7.x, found " . $ver)
}

:local ident [/system identity get name]
:if ($ident = $name) do={
    $emit kind="PASS" id="identity" detail=$ident
} else={
    $emit kind="WARN" id="identity" detail=("identity is " . $ident . ", expected " . $name)
}

:local tz [/system clock get time-zone-name]
:if ($tz = $timeZone) do={
    $emit kind="PASS" id="timezone" detail=$tz
} else={
    $emit kind="WARN" id="timezone" detail=("time zone is " . $tz . ", expected " . $timeZone)
}

:local ntp [/system ntp client get enabled]
:if ($ntp = true) do={
    $emit kind="PASS" id="ntp" detail="NTP client enabled"
} else={
    $emit kind="FAIL" id="ntp" detail="NTP client is disabled; voucher expiry needs correct time"
}

# ==============================================================================
# 2) الجسر والعنوان وDHCP
# ==============================================================================
:local bid [/interface bridge find where name=$bridge]
:if ([:len $bid] = 0) do={
    $emit kind="FAIL" id="bridge" detail=("bridge " . $bridge . " not found")
} else={
    $emit kind="PASS" id="bridge" detail=$bridge
    :local arp [/interface bridge get ($bid->0) arp]
    :if ($arpReplyOnly = true && $arp != "reply-only") do={
        $emit kind="FAIL" id="bridge-arp" detail=("arp=" . $arp . ", expected reply-only")
    } else={
        $emit kind="PASS" id="bridge-arp" detail=("arp=" . $arp)
    }
    :local snoop [/interface bridge get ($bid->0) dhcp-snooping]
    :if ($dhcpSnooping = true && $snoop != true) do={
        $emit kind="FAIL" id="dhcp-snooping" detail="DHCP snooping is disabled on the bridge"
    } else={
        $emit kind="PASS" id="dhcp-snooping" detail=("dhcp-snooping=" . [:tostr $snoop])
    }
}

:local ilid [/interface list find where name="eb-lan"]
:if ([:len $ilid] = 0) do={
    $emit kind="FAIL" id="lan-list" detail="interface list eb-lan not found"
} else={
    :local ilm [/interface list member find where list="eb-lan" and interface=$bridge]
    :if ([:len $ilm] = 0) do={
        $emit kind="FAIL" id="lan-list" detail="eb-lan does not contain the hotspot bridge"
    } else={
        $emit kind="PASS" id="lan-list" detail="eb-lan contains the hotspot bridge"
    }
}

:local addr [/ip address find where address=($gw . "/" . $prefix)]
:if ([:len $addr] = 0) do={
    $emit kind="FAIL" id="gateway" detail=("address " . $gw . "/" . $prefix . " not found")
} else={
    $emit kind="PASS" id="gateway" detail=($gw . "/" . $prefix)
}

:local pool [/ip pool find where name=$poolName]
:if ([:len $pool] = 0) do={
    $emit kind="FAIL" id="dhcp-pool" detail=("address pool " . $poolName . " not found")
} else={
    $emit kind="PASS" id="dhcp-pool" detail=$poolName
}

:local dhcp [/ip dhcp-server find where interface=$bridge]
:if ([:len $dhcp] = 0) do={
    $emit kind="FAIL" id="dhcp-server" detail="no DHCP server on the hotspot bridge"
} else={
    :local dhcpDisabled [/ip dhcp-server get ($dhcp->0) disabled]
    :local dhcpName [/ip dhcp-server get ($dhcp->0) name]
    :local dhcpPool [:tostr [/ip dhcp-server get ($dhcp->0) address-pool]]
    :if ($dhcpDisabled = true) do={
        $emit kind="FAIL" id="dhcp-server" detail=("DHCP server " . $dhcpName . " is disabled")
    } else={
        $emit kind="PASS" id="dhcp-server" detail=$dhcpName
    }
    :if ($dhcpPool = $poolName) do={
        $emit kind="PASS" id="dhcp-pool-link" detail=$dhcpPool
    } else={
        $emit kind="FAIL" id="dhcp-pool-link" detail=("address-pool=" . $dhcpPool . ", expected " . $poolName)
    }
}

:local alert [/ip dhcp-server alert find where interface=$bridge]
:if ([:len $alert] = 0) do={
    $emit kind="WARN" id="rogue-dhcp" detail="rogue DHCP alert is not configured"
} else={
    $emit kind="PASS" id="rogue-dhcp" detail="rogue DHCP alert configured"
}

# Bridge ports: horizon=1 isolates clients at L2.
:foreach p in=$lanPorts do={
    :local bp [/interface bridge port find where bridge=$bridge interface=$p]
    :if ([:len $bp] > 0) do={
        :local h [/interface bridge port get ($bp->0) horizon]
        :if ($h = 1) do={
            $emit kind="PASS" id=("bridge-port-" . $p) detail="horizon=1"
        } else={
            $emit kind="FAIL" id=("bridge-port-" . $p) detail=("horizon=" . [:tostr $h] . ", expected 1")
        }
    } else={
        $emit kind="WARN" id=("bridge-port-" . $p) detail=("port " . $p . " is not in the bridge")
    }
}

# ==============================================================================
# 3) DNS
# ==============================================================================
:local dnsList [:toarray [/ip dns get servers]]
:if ([:len $dnsList] = 0) do={
    $emit kind="FAIL" id="dns" detail="no DNS servers configured"
} else={
    :local dnsDisplay ""
    :foreach s in=$dnsList do={ :set dnsDisplay ($dnsDisplay . [:tostr $s] . " ") }
    $emit kind="PASS" id="dns" detail=$dnsDisplay
    :foreach s in=[:toarray $dnsServers] do={
        :local found false
        :foreach a in=$dnsList do={
            :if ([:tostr $a] = [:tostr $s]) do={ :set found true }
        }
        :if ($found = false) do={
            $emit kind="FAIL" id=("dns-" . $s) detail="configured DNS server is missing"
        } else={
            $emit kind="PASS" id=("dns-" . $s) detail="present"
        }
    }
}
:local dnsRemote [/ip dns get allow-remote-requests]
:if ($dnsRemote = true) do={
    $emit kind="PASS" id="dns-remote" detail="remote requests allowed for hotspot clients"
} else={
    $emit kind="FAIL" id="dns-remote" detail="allow-remote-requests is disabled"
}

# ==============================================================================
# 4) الهوتسبوت والبروفايل
# ==============================================================================
:local hid [/ip hotspot find where interface=$bridge]
:if ([:len $hid] = 0) do={
    $emit kind="FAIL" id="hotspot-server" detail="no hotspot server on the bridge"
} else={
    :local hname [:tostr [/ip hotspot get ($hid->0) name]]
    :local hprof [:tostr [/ip hotspot get ($hid->0) profile]]
    :local hdis [/ip hotspot get ($hid->0) disabled]
    :if ($hdis = true) do={
        $emit kind="FAIL" id="hotspot-server" detail=("hotspot " . $hname . " is disabled")
    } else={
        $emit kind="PASS" id="hotspot-server" detail=$hname
    }
    :if ($hprof = $hsProfile) do={
        $emit kind="PASS" id="hotspot-profile-link" detail=$hprof
    } else={
        $emit kind="FAIL" id="hotspot-profile-link" detail=("profile is " . $hprof . ", expected " . $hsProfile)
    }
}

:local pid [/ip hotspot profile find where name=$hsProfile]
:if ([:len $pid] = 0) do={
    $emit kind="FAIL" id="hotspot-profile" detail=("profile " . $hsProfile . " not found")
} else={
    :local loginBy [/ip hotspot profile get ($pid->0) login-by]
    :local loginDisplay [$listDisplay value=$loginBy]
    :if ([$hasToken haystack=$loginBy needle="http-chap"] = false) do={
        $emit kind="FAIL" id="login-chap" detail=("login-by=" . $loginDisplay . " does not include http-chap")
    } else={
        $emit kind="PASS" id="login-chap" detail="http-chap enabled"
    }
    :if ([$hasToken haystack=$loginBy needle="cookie"] = false) do={
        $emit kind="FAIL" id="login-cookie" detail="cookie login is missing"
    } else={
        $emit kind="PASS" id="login-cookie" detail="cookie login enabled"
    }
    :if ($allowPap = true) do={
        :if ([$hasToken haystack=$loginBy needle="http-pap"] = false) do={
            $emit kind="FAIL" id="login-pap" detail="allowPap=true but http-pap is missing"
        } else={
            $emit kind="WARN" id="login-pap" detail="PAP fallback is enabled by configuration"
        }
    } else={
        :if ([$hasToken haystack=$loginBy needle="http-pap"] = true) do={
            $emit kind="FAIL" id="login-pap" detail="PAP is enabled while allowPap=false"
        } else={
            $emit kind="PASS" id="login-pap" detail="PAP disabled"
        }
    }
    :local ha [:tostr [/ip hotspot profile get ($pid->0) hotspot-address]]
    :if ($ha = $gw) do={
        $emit kind="PASS" id="hotspot-address" detail=$ha
    } else={
        $emit kind="WARN" id="hotspot-address" detail=("hotspot-address=" . $ha . ", expected " . $gw)
    }
    :local dn [:tostr [/ip hotspot profile get ($pid->0) dns-name]]
    :if ($dn = $dnsName) do={
        $emit kind="PASS" id="hotspot-dns-name" detail=$dn
    } else={
        $emit kind="WARN" id="hotspot-dns-name" detail=("dns-name=" . $dn . ", expected " . $dnsName)
    }
}

# Package profiles: shared-users=1 and the configured rate limit.
:foreach pk in=$packages do={
    :local pname ($pk->0)
    :local prate ($pk->1)
    :local ppid [/ip hotspot user profile find where name=$pname]
    :if ([:len $ppid] = 0) do={
        $emit kind="FAIL" id=("package-" . $pname) detail="package profile not found"
    } else={
        :local su [:tostr [/ip hotspot user profile get ($ppid->0) shared-users]]
        :local rate [:tostr [/ip hotspot user profile get ($ppid->0) rate-limit]]
        :if ($su = "1") do={
            $emit kind="PASS" id=("package-" . $pname . "-shared") detail="shared-users=1"
        } else={
            $emit kind="FAIL" id=("package-" . $pname . "-shared") detail=("shared-users=" . $su . ", expected 1")
        }
        :if ($rate = $prate) do={
            $emit kind="PASS" id=("package-" . $pname . "-rate") detail=$rate
        } else={
            $emit kind="WARN" id=("package-" . $pname . "-rate") detail=("rate-limit=" . $rate . ", expected " . $prate)
        }
    }
}

# ==============================================================================
# 5) Walled garden
# ==============================================================================
:foreach h in=$shillingHosts do={
    :local wg [/ip hotspot walled-garden find where dst-host=$h]
    :if ([:len $wg] = 0) do={
        $emit kind="FAIL" id=("walled-garden-" . $h) detail="web walled-garden entry is missing"
    } else={
        $emit kind="PASS" id=("walled-garden-" . $h) detail="present"
    }
}
:foreach h in=$shillingAppHosts do={
    :local wg [/ip hotspot walled-garden ip find where dst-host=$h]
    :if ([:len $wg] = 0) do={
        $emit kind="FAIL" id=("walled-garden-ip-" . $h) detail="app walled-garden entry is missing"
    } else={
        $emit kind="PASS" id=("walled-garden-ip-" . $h) detail="present"
    }
}
:if ([:len $devHost] > 0) do={
    :local wg [/ip hotspot walled-garden find where dst-host=$devHost]
    :local wgip [/ip hotspot walled-garden ip find where dst-host=$devHost]
    :if ([:len $wg] = 0 || [:len $wgip] = 0) do={
        $emit kind="WARN" id="walled-garden-dev" detail="developer page is not fully allowed before login"
    } else={
        $emit kind="PASS" id="walled-garden-dev" detail="developer page allowed"
    }
}

# ==============================================================================
# 6) جدار الحماية: القواعد الأساسية والترتيب
# ==============================================================================
:local fwAll [/ip firewall filter find where comment~"^ElBasha:"]
:local fwCount [:len $fwAll]
:if ($fwCount = 0) do={
    $emit kind="FAIL" id="firewall" detail="no ElBasha firewall rules found"
} else={
    $emit kind="PASS" id="firewall" detail=([:tostr $fwCount] . " ElBasha filter rules")
}

:local est [/ip firewall filter find where comment="ElBasha: accept established input"]
:if ([:len $est] = 0) do={
    $emit kind="FAIL" id="fw-established" detail="established/related input accept rule is missing"
} else={
    $emit kind="PASS" id="fw-established" detail="present"
}

:local inv [/ip firewall filter find where comment="ElBasha: drop invalid"]
:if ([:len $inv] = 0) do={
    $emit kind="FAIL" id="fw-invalid" detail="invalid input drop rule is missing"
} else={
    $emit kind="PASS" id="fw-invalid" detail="present"
}

:local wanDrop [/ip firewall filter find where comment="ElBasha: no management from WAN"]
:if ([:len $wanDrop] = 0) do={
    $emit kind="FAIL" id="fw-wan-management" detail="WAN management drop rule is missing"
} else={
    :local dpRaw [/ip firewall filter get ($wanDrop->0) dst-port]
    :local dpTokens [:toarray $dpRaw]
    :local missing ""
    :foreach port in={8291;22;23;21;8728;8729;80;443} do={
        :local found false
        :foreach t in=$dpTokens do={
            :if ([:tostr $t] = [:tostr $port]) do={ :set found true }
        }
        :if ($found = false) do={ :set missing ($missing . [:tostr $port] . " ") }
    }
    :if ([:len $missing] > 0) do={
        $emit kind="FAIL" id="fw-wan-management" detail=("missing WAN management ports: " . $missing)
    } else={
        $emit kind="PASS" id="fw-wan-management" detail="all management ports dropped from WAN"
    }
}

:local lanDrop [/ip firewall filter find where comment="ElBasha: no management from hotspot clients"]
:if ([:len $lanDrop] = 0) do={
    $emit kind="FAIL" id="fw-hotspot-management" detail="hotspot-client management drop rule is missing"
} else={
    :local src [:tostr [/ip firewall filter get ($lanDrop->0) src-address]]
    :if ($src = ($net . "/" . $prefix)) do={
        $emit kind="PASS" id="fw-hotspot-management" detail=("source=" . $src)
    } else={
        $emit kind="FAIL" id="fw-hotspot-management" detail=("source=" . $src . ", expected " . $net . "/" . $prefix)
    }
}

:if ([:len $adminLan] > 0) do={
    :local lanAdmin [/ip firewall filter find where comment="ElBasha: LAN admin from trusted address"]
    :if ([:len $lanAdmin] = 0) do={
        $emit kind="FAIL" id="fw-lan-admin" detail="adminLan is set but the LAN admin accept rule is missing"
    } else={
        $emit kind="PASS" id="fw-lan-admin" detail="present"
    }
} else={
    $emit kind="PASS" id="fw-lan-admin" detail="adminLan is empty; LAN admin is closed"
}

:if ([:len $adminAllow] > 0) do={
    :local remote [/ip firewall filter find where comment="ElBasha: remote admin from trusted address"]
    :if ([:len $remote] = 0) do={
        $emit kind="FAIL" id="fw-remote-admin" detail="adminAllow is set but the remote admin accept rule is missing"
    } else={
        $emit kind="PASS" id="fw-remote-admin" detail="present"
    }
} else={
    $emit kind="PASS" id="fw-remote-admin" detail="adminAllow is empty; WAN admin is closed"
}

:if ([:len $apiAllow] > 0) do={
    :local apiRule [/ip firewall filter find where comment="ElBasha: Shilling API-SSL"]
    :if ([:len $apiRule] = 0) do={
        $emit kind="FAIL" id="fw-api" detail="apiAllow is set but the API-SSL accept rule is missing"
    } else={
        $emit kind="PASS" id="fw-api" detail="present"
    }
}

:local wanDefault [/ip firewall filter find where comment="ElBasha: default drop WAN input"]
:if ([:len $wanDefault] = 0) do={
    $emit kind="FAIL" id="fw-wan-default" detail="default WAN input drop is missing"
} else={
    :local wanDefaultIdx [$indexOf target=($wanDefault->0)]
    :local wanMgmtIdx -1
    :if ([:len $wanDrop] > 0) do={ :set wanMgmtIdx [$indexOf target=($wanDrop->0)] }
    :local apiIdx -1
    :if ([:len $apiAllow] > 0) do={
        :local ar [/ip firewall filter find where comment="ElBasha: Shilling API-SSL"]
        :if ([:len $ar] > 0) do={ :set apiIdx [$indexOf target=($ar->0)] }
    }
    :if ($wanMgmtIdx >= 0 && $wanDefaultIdx < $wanMgmtIdx) do={
        $emit kind="FAIL" id="fw-order-wan" detail="default WAN drop is before the management drop"
    } else={
        $emit kind="PASS" id="fw-order-wan" detail="default WAN drop is after the management drop"
    }
    :if ($apiIdx >= 0 && $apiIdx > $wanMgmtIdx) do={
        $emit kind="FAIL" id="fw-order-api" detail="API-SSL accept is after the WAN management drop"
    } else={
        $emit kind="PASS" id="fw-order-api" detail="API-SSL accept precedes the WAN management drop"
    }
}

:local lanAdminRule [/ip firewall filter find where comment="ElBasha: LAN admin from trusted address"]
:if ([:len $lanAdminRule] > 0 && [:len $lanDrop] > 0) do={
    :local lanAdminIdx [$indexOf target=($lanAdminRule->0)]
    :local lanDropIdx [$indexOf target=($lanDrop->0)]
    :if ($lanAdminIdx > $lanDropIdx) do={
        $emit kind="FAIL" id="fw-order-lan" detail="LAN admin accept is after the hotspot-client drop"
    } else={
        $emit kind="PASS" id="fw-order-lan" detail="LAN admin accept precedes the hotspot-client drop"
    }
}

:foreach c in={"ElBasha: accept established input";"ElBasha: drop invalid";"ElBasha: no management from WAN";"ElBasha: no management from hotspot clients";"ElBasha: default drop WAN input"} do={
    :local n [$countComment comment=$c]
    :if ($n > 1) do={
        $emit kind="FAIL" id=("fw-duplicate-" . $c) detail=([:tostr $n] . " duplicate rules")
    } else={
        $emit kind="PASS" id=("fw-unique-" . $c) detail="one rule"
    }
}

:foreach c in={"ElBasha: force family DNS (udp)";"ElBasha: force family DNS (tcp)";"ElBasha: masquerade clients"} do={
    :local n [/ip firewall nat find where comment=$c]
    :if ([:len $n] = 0) do={
        $emit kind="FAIL" id=("nat-" . $c) detail="NAT rule is missing"
    } else={
        $emit kind="PASS" id=("nat-" . $c) detail="present"
    }
}

:if ($antiTether = true) do={
    :local ttl [/ip firewall mangle find where comment="ElBasha: TTL=1 anti-tethering"]
    :if ([:len $ttl] = 0) do={
        $emit kind="FAIL" id="mangle-ttl" detail="anti-tethering TTL rule is missing"
    } else={
        $emit kind="PASS" id="mangle-ttl" detail="present"
    }
}
:if ($blockDoH = true) do={
    :local dohA [/ip firewall filter find where comment~"^ElBasha: reject DNS-over"]
    :local dohB [/ip firewall filter find where comment~"^ElBasha: reject DoH"]
    :local dohCount ([:len $dohA] + [:len $dohB])
    :if ($dohCount < 4) do={
        $emit kind="FAIL" id="fw-doh" detail="DoH/DoT reject rules are incomplete"
    } else={
        $emit kind="PASS" id="fw-doh" detail=([:tostr $dohCount] . " DoH/DoT reject rules")
    }
}

:local chat [/ip firewall address-list find where list="eb-chat"]
:local dohList [/ip firewall address-list find where list="eb-doh"]
:local chatCount [:len $chat]
:local dohListCount [:len $dohList]
:if ($chatCount = 0 || $dohListCount = 0) do={
    $emit kind="FAIL" id="address-lists" detail="eb-chat or eb-doh address list is empty"
} else={
    $emit kind="PASS" id="address-lists" detail=([:tostr $chatCount] . " Telegram, " . [:tostr $dohListCount] . " DoH")
}

# ==============================================================================
# 7) API-SSL والمستخدم والصلاحيات
# ==============================================================================
:local apiWanted (([:len $apiPass] >= 12) && ([:len $apiAllow] > 0))
:local apiSvc [/ip service find where name="api"]
:if ([:len $apiSvc] = 0) do={
    $emit kind="FAIL" id="api-plain" detail="plain API service not found"
} else={
    :local apiDis [/ip service get ($apiSvc->0) disabled]
    :if ($apiDis = true) do={
        $emit kind="PASS" id="api-plain" detail="plain API disabled"
    } else={
        $emit kind="FAIL" id="api-plain" detail="plain API is enabled"
    }
}

:local sslSvc [/ip service find where name="api-ssl"]
:if ([:len $sslSvc] = 0) do={
    $emit kind="FAIL" id="api-ssl" detail="api-ssl service not found"
} else={
    :local sslDis [/ip service get ($sslSvc->0) disabled]
    :if ($apiWanted = true) do={
        :if ($sslDis = true) do={
            $emit kind="FAIL" id="api-ssl" detail="API credentials are set but api-ssl is disabled"
        } else={
            $emit kind="PASS" id="api-ssl" detail="api-ssl enabled"
        }
        :local cert [:tostr [/ip service get ($sslSvc->0) certificate]]
        :if ($cert = "eb-api-ssl") do={
            $emit kind="PASS" id="api-cert" detail=$cert
        } else={
            $emit kind="FAIL" id="api-cert" detail=("certificate=" . $cert . ", expected eb-api-ssl")
        }
        :local avail [/ip service get ($sslSvc->0) available-from]
        :local availDisplay [$listDisplay value=$avail]
        :if ([$listEquals left=$avail right=$apiAllow] = true) do={
            $emit kind="PASS" id="api-allow" detail=$availDisplay
        } else={
            $emit kind="FAIL" id="api-allow" detail=("available-from=" . $availDisplay . ", expected " . $apiAllow)
        }
        :local certId [/certificate find where name="eb-api-ssl"]
        :if ([:len $certId] = 0) do={
            $emit kind="FAIL" id="api-certificate" detail="eb-api-ssl certificate not found"
        } else={
            $emit kind="PASS" id="api-certificate" detail="eb-api-ssl exists"
        }
    } else={
        :if ($sslDis = true) do={
            $emit kind="PASS" id="api-ssl" detail="api-ssl disabled (no credentials configured)"
        } else={
            $emit kind="FAIL" id="api-ssl" detail="api-ssl is enabled without a 12+ char password and allow-list"
        }
    }
}

:local grp [/user group find where name="eb-api"]
:if ([:len $grp] = 0) do={
    $emit kind="FAIL" id="api-group" detail="user group eb-api not found"
} else={
    :local pol [/user group get ($grp->0) policy]
    :local polDisplay [$listDisplay value=$pol]
    :local ok true
    :foreach p in={"api";"read";"write"} do={
        :if ([$hasToken haystack=$pol needle=$p] = false) do={ :set ok false }
    }
    :foreach p in={"full";"policy";"sensitive";"reboot";"romon";"sniff";"test";"ftp";"password";"web";"winbox";"ssh";"local";"telnet"} do={
        :if ([$hasToken haystack=$pol needle=$p] = true) do={ :set ok false }
    }
    :if ($ok = true) do={
        $emit kind="PASS" id="api-group" detail=("policy=" . $polDisplay)
    } else={
        $emit kind="FAIL" id="api-group" detail=("unexpected policy=" . $polDisplay)
    }
}

:if ($apiUser = "admin") do={
    $emit kind="FAIL" id="api-user" detail="API user must not be admin"
} else={
    :if ($apiWanted = true) do={
        :local uid [/user find where name=$apiUser]
        :if ([:len $uid] = 0) do={
            $emit kind="FAIL" id="api-user" detail=("user " . $apiUser . " not found")
        } else={
            :local ug [:tostr [/user get ($uid->0) group]]
            :local ua [/user get ($uid->0) address]
            :local uaDisplay [$listDisplay value=$ua]
            :if ($ug = "eb-api") do={
                $emit kind="PASS" id="api-user-group" detail=$ug
            } else={
                $emit kind="FAIL" id="api-user-group" detail=("group=" . $ug . ", expected eb-api")
            }
            :if ([$listEquals left=$ua right=$apiAllow] = true) do={
                $emit kind="PASS" id="api-user-address" detail=$uaDisplay
            } else={
                $emit kind="FAIL" id="api-user-address" detail=("address=" . $uaDisplay . ", expected " . $apiAllow)
            }
        }
    } else={
        $emit kind="PASS" id="api-user" detail="no API credentials configured; user not required"
    }
}

# ==============================================================================
# 8) الطوابير
# ==============================================================================
:foreach q in={"eb-pcq-down";"eb-pcq-up"} do={
    :local qid [/queue type find where name=$q]
    :if ([:len $qid] = 0) do={
        $emit kind="FAIL" id=("queue-type-" . $q) detail="queue type not found"
    } else={
        :local kind [:tostr [/queue type get ($qid->0) kind]]
        :if ($kind = "pcq") do={
            $emit kind="PASS" id=("queue-type-" . $q) detail="kind=pcq"
        } else={
            $emit kind="FAIL" id=("queue-type-" . $q) detail=("kind=" . $kind . ", expected pcq")
        }
    }
}
:foreach q in={"EB-DOWN";"EB-UP"} do={
    :local qid [/queue tree find where name=$q]
    :if ([:len $qid] = 0) do={
        $emit kind="FAIL" id=("queue-tree-" . $q) detail="queue tree not found"
    } else={
        :local dis [/queue tree get ($qid->0) disabled]
        :if ($dis = true) do={
            $emit kind="FAIL" id=("queue-tree-" . $q) detail="queue tree is disabled"
        } else={
            $emit kind="PASS" id=("queue-tree-" . $q) detail="present"
        }
    }
}
:local qCount [/queue tree find where comment~"^ElBasha:"]
:local qCountLen [:len $qCount]
:if ($qCountLen < 10) do={
    $emit kind="FAIL" id="queue-count" detail=("only " . [:tostr $qCountLen] . " ElBasha queue trees found")
} else={
    $emit kind="PASS" id="queue-count" detail=([:tostr $qCountLen] . " ElBasha queue trees")
}

# ==============================================================================
# 9) الجدولة والنسخ الاحتياطي والمراقبة
# ==============================================================================
:foreach s in={"eb-backup";"eb-cleanup"} do={
    :local sid [/system scheduler find where name=$s]
    :if ([:len $sid] = 0) do={
        $emit kind="FAIL" id=("scheduler-" . $s) detail="scheduler not found"
    } else={
        :local dis [/system scheduler get ($sid->0) disabled]
        :if ($dis = true) do={
            $emit kind="FAIL" id=("scheduler-" . $s) detail="scheduler is disabled"
        } else={
            $emit kind="PASS" id=("scheduler-" . $s) detail="enabled"
        }
    }
}
:local rebootSched [/system scheduler find where name="eb-weekly-reboot"]
:if ($weeklyReboot = true) do={
    :if ([:len $rebootSched] = 0) do={
        $emit kind="FAIL" id="scheduler-reboot" detail="weeklyReboot=true but the scheduler is missing"
    } else={
        $emit kind="PASS" id="scheduler-reboot" detail="weekly reboot scheduled"
    }
} else={
    :if ([:len $rebootSched] = 0) do={
        $emit kind="PASS" id="scheduler-reboot" detail="weekly reboot disabled by configuration"
    } else={
        $emit kind="WARN" id="scheduler-reboot" detail="weekly reboot scheduler exists while weeklyReboot=false"
    }
}
:foreach s in={"eb-backup";"eb-cleanup"} do={
    :local sid [/system script find where name=$s]
    :if ([:len $sid] = 0) do={
        $emit kind="FAIL" id=("script-" . $s) detail="system script not found"
    } else={
        $emit kind="PASS" id=("script-" . $s) detail="present"
    }
}
:local wd [/system watchdog get watchdog-timer]
:if ($wd = true) do={
    $emit kind="PASS" id="watchdog" detail="watchdog-timer enabled"
} else={
    $emit kind="WARN" id="watchdog" detail="watchdog-timer is disabled"
}
:local waddr [:tostr [/system watchdog get watch-address]]
:if ($waddr = $watchIp) do={
    $emit kind="PASS" id="watchdog-address" detail=$waddr
} else={
    $emit kind="WARN" id="watchdog-address" detail=("watch-address=" . $waddr . ", expected " . $watchIp)
}

# ==============================================================================
# 10) الملخص
# ==============================================================================
:put ("SELFTEST|SUMMARY|pass=" . [:tostr $ebSelfPass] . "|fail=" . [:tostr $ebSelfFail] . "|warn=" . [:tostr $ebSelfWarn])
:if ($ebSelfFail > 0) do={
    :put ("ElBasha SELFTEST: FAIL - " . [:tostr $ebSelfFail] . " required check(s) failed. Review the SELFTEST|FAIL lines.")
    :log warning ("ElBasha SELFTEST: " . [:tostr $ebSelfFail] . " failed, " . [:tostr $ebSelfWarn] . " warnings")
} else={
    :put ("ElBasha SELFTEST: PASS - " . [:tostr $ebSelfPass] . " checks passed, " . [:tostr $ebSelfWarn] . " warning(s).")
    :log info ("ElBasha SELFTEST: PASS, " . [:tostr $ebSelfWarn] . " warnings")
}
