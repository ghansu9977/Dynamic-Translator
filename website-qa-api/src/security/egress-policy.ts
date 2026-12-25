import dns from 'node:dns/promises';
import ipaddr from 'ipaddr.js';
import { config } from '../config.js';

export function isPublicIpAddress(ipStr: string): boolean {
  try {
    let addr = ipaddr.parse(ipStr);
    if (addr.kind() === 'ipv6' && (addr as ipaddr.IPv6).isIPv4MappedAddress()) {
      addr = (addr as ipaddr.IPv6).toIPv4Address();
    }
    return addr.range() === 'unicast';
  } catch {
    return false;
  }
}

export async function assertPublicEgressHost(hostname: string): Promise<string[]> {
  if (config.allowPrivateFixtures && (hostname === '127.0.0.1' || hostname === 'localhost')) {
    return ['127.0.0.1'];
  }
  const records = await dns.lookup(hostname, { all: true, verbatim: true });
  if (!records.length) {
    throw new Error('DNS resolution returned no records');
  }
  const ips: string[] = [];
  for (const rec of records) {
    if (!isPublicIpAddress(rec.address)) {
      throw new Error(`Blocked non-public destination IP range for ${hostname}`);
    }
    ips.push(rec.address);
  }
  return ips;
}
