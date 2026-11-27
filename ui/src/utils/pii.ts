import type { CaseRecord } from '../types';

export function maskName(name?: string | null): string {
  if (!name || typeof name !== 'string') return '***';
  return name
    .trim()
    .split(/\s+/)
    .map((part) => {
      if (part.length <= 1) return '*';
      return part[0] + '*'.repeat(Math.min(part.length - 1, 5));
    })
    .join(' ');
}

export function maskIdNumber(id?: string | null): string {
  if (!id || typeof id !== 'string') return '****';
  const clean = id.trim();
  if (clean.length <= 4) return '*'.repeat(clean.length);
  return `${'*'.repeat(clean.length - 4)}${clean.slice(-4)}`;
}

export function maskPhone(phone?: string | null): string {
  if (!phone || typeof phone !== 'string') return '******';
  const clean = phone.trim();
  if (clean.length <= 4) return '*'.repeat(clean.length);
  return `${'*'.repeat(Math.max(4, clean.length - 4))}${clean.slice(-4)}`;
}

export function maskIp(ip?: string | null): string {
  if (!ip || typeof ip !== 'string') return '***.***.***';
  const parts = ip.trim().split('.');
  if (parts.length === 4) {
    return `${parts[0]}.${parts[1]}.***.***`;
  }
  return ip.slice(0, 4) + '***';
}

export function maskDevice(deviceId?: string | null): string {
  if (!deviceId || typeof deviceId !== 'string') return 'dev-***';
  if (deviceId.length <= 6) return '***' + deviceId.slice(-2);
  return `${deviceId.slice(0, 4)}***${deviceId.slice(-3)}`;
}

export function maskDob(dob?: string | null): string {
  if (!dob || typeof dob !== 'string') return '****-**-**';
  const match = dob.match(/^(\d{4})-\d{2}-\d{2}$/);
  if (match) return `${match[1]}-**-**`;
  return '****-**-**';
}

export interface DisplayPii {
  name: string;
  dob: string;
  idType: string;
  idNumber: string;
  phone: string;
  ipAddress: string;
  deviceId: string;
  isRevealed: boolean;
}

function pickStr(obj: Record<string, unknown> | undefined, ...keys: string[]): string | undefined {
  if (!obj) return undefined;
  for (const key of keys) {
    const val = obj[key];
    if (typeof val === 'string' && val.trim().length > 0) {
      return val;
    }
  }
  return undefined;
}

/**
 * Resolves PII strictly respecting revealPii (which is only allowed in KYC Analyst role).
 * Defaults to masked values from `applicant_masked` or client-side masking fallback.
 */
export function resolveCasePii(c: CaseRecord, revealPii: boolean): DisplayPii {
  const masked = c.applicant_masked ?? {};
  const form = c.form_data ?? {};

  const rawName = pickStr(form, 'applicant_name', 'full_name', 'name');
  const rawDob = pickStr(form, 'dob', 'date_of_birth');
  const rawIdType = pickStr(form, 'id_type') ?? pickStr(masked, 'id_type') ?? 'ID';
  const rawIdNumber = pickStr(form, 'id_number', 'document_number');
  const rawPhone = pickStr(form, 'phone', 'phone_number');
  const rawIp = pickStr(form, 'ip_address', 'ip');
  const rawDevice = pickStr(form, 'device_id');

  if (revealPii) {
    return {
      name: rawName ?? pickStr(masked, 'applicant_name', 'name') ?? 'Unknown',
      dob: rawDob ?? pickStr(masked, 'dob') ?? 'N/A',
      idType: rawIdType.toUpperCase(),
      idNumber: rawIdNumber ?? pickStr(masked, 'id_number') ?? 'N/A',
      phone: rawPhone ?? pickStr(masked, 'phone') ?? 'N/A',
      ipAddress: rawIp ?? pickStr(masked, 'ip_address') ?? 'N/A',
      deviceId: rawDevice ?? pickStr(masked, 'device_id') ?? 'N/A',
      isRevealed: true,
    };
  }

  return {
    name: pickStr(masked, 'applicant_name', 'name') ?? maskName(rawName),
    dob: pickStr(masked, 'dob') ?? maskDob(rawDob),
    idType: (pickStr(masked, 'id_type') ?? rawIdType).toUpperCase(),
    idNumber: pickStr(masked, 'id_number') ?? maskIdNumber(rawIdNumber),
    phone: pickStr(masked, 'phone') ?? maskPhone(rawPhone),
    ipAddress: pickStr(masked, 'ip_address') ?? maskIp(rawIp),
    deviceId: pickStr(masked, 'device_id') ?? maskDevice(rawDevice),
    isRevealed: false,
  };
}

export function normalizeBase64Image(raw?: string | null): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('data:image/')) return trimmed;
  let mime = 'image/png';
  if (trimmed.startsWith('/9j/')) {
    mime = 'image/jpeg';
  } else if (trimmed.startsWith('iVBOR')) {
    mime = 'image/png';
  } else if (trimmed.startsWith('UklGR')) {
    mime = 'image/webp';
  } else if (trimmed.startsWith('R0lGOD')) {
    mime = 'image/gif';
  }
  return `data:${mime};base64,${trimmed}`;
}
