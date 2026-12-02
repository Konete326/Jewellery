import { ENV } from './env.js';

const normalizeOrigin = (value) => (typeof value === 'string' ? value.trim().replace(/\/+$/, '').toLowerCase() : '');
const stripWww = (host) => host.replace(/^www\./, '');

const parseHostParts = (value) => {
  if (!value || typeof value !== 'string') return { host: '', hostname: '' };
  const first = value.split(',')[0].trim();
  if (!first) return { host: '', hostname: '' };
  try {
    const parsed = first.includes('://') ? new URL(first) : new URL(`http://${first}`);
    return { host: parsed.host.toLowerCase(), hostname: parsed.hostname.toLowerCase() };
  } catch {
    const cleaned = first.toLowerCase().replace(/\/+$/, '');
    return { host: cleaned, hostname: cleaned.split(':')[0] };
  }
};

const buildConfiguredOrigins = () => {
  const rawList = [
    ENV.CLIENT_URL,
    process.env.CORS_ORIGINS || '',
    'http://localhost:5173',
    'http://localhost:5000',
    'http://localhost:3000',
    'http://127.0.0.1:5173',
    'http://127.0.0.1:5000'
  ];

  const origins = new Set();
  for (const entry of rawList) {
    if (!entry) continue;
    for (const part of String(entry).split(',')) {
      const normalized = normalizeOrigin(part);
      if (!normalized) continue;
      origins.add(normalized);
      try {
        const parsed = new URL(normalized);
        const altHost = parsed.hostname.startsWith('www.') ? parsed.hostname.slice(4) : `www.${parsed.hostname}`;
        const portPart = parsed.port ? `:${parsed.port}` : '';
        origins.add(`${parsed.protocol}//${altHost}${portPart}`);
      } catch {}
    }
  }
  return origins;
};

const isLocalOrPrivateOrigin = (hostname) => {
  if (!hostname) return false;
  if (['localhost', '127.0.0.1', '::1', '[::1]'].includes(hostname)) return true;
  if (ENV.NODE_ENV === 'production') return false;
  return (
    /^192\.168\.\d{1,3}\.\d{1,3}$/.test(hostname) ||
    /^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname) ||
    /^172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}$/.test(hostname)
  );
};

const isTrustedDomain = (hostname) => {
  if (!hostname) return false;
  return (
    hostname === 'khalilandsonsjewellers.com' ||
    hostname.endsWith('.khalilandsonsjewellers.com') ||
    hostname.endsWith('.hostingersite.com') ||
    hostname.endsWith('.hstgr.io')
  );
};

const isSameHostRequest = (origin, req) => {
  const originParts = parseHostParts(origin);
  const originBase = stripWww(originParts.hostname);
  if (!originParts.host && !originBase) return false;

  for (const headerVal of [req?.headers?.['x-forwarded-host'], req?.headers?.host]) {
    if (!headerVal) continue;
    const reqParts = parseHostParts(headerVal);
    if (originParts.host && reqParts.host && originParts.host === reqParts.host) return true;
    if (originBase && reqParts.hostname && originBase === stripWww(reqParts.hostname)) return true;
  }
  return false;
};

export const isOriginAllowed = (origin, req = null) => {
  if (!origin) return true;
  const normalized = normalizeOrigin(origin);
  if (!normalized || normalized === 'null') return false;
  if (buildConfiguredOrigins().has(normalized)) return true;
  if (req && isSameHostRequest(normalized, req)) return true;

  const { hostname } = parseHostParts(normalized);
  return isLocalOrPrivateOrigin(hostname) || isTrustedDomain(hostname);
};

export const corsOptions = (req, callback) => {
  callback(null, {
    origin: isOriginAllowed(req.headers?.origin, req),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin', 'X-Order-Phone', 'Cache-Control', 'Pragma'],
    optionsSuccessStatus: 204
  });
};
