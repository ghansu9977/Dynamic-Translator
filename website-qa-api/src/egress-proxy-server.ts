import { config } from './config.js';
import { startPinnedEgressProxy } from './security/egress-proxy.js';

const { proxyUrl } = await startPinnedEgressProxy(config.host, config.egressProxyPort);
console.log(`egress-proxy listening on ${proxyUrl}`);
