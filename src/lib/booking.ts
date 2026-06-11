import { isValidServiceId } from '@/lib/services';

export type BookingPayload = {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  location: string;
  message?: string;
};

export function formatBookingDate(date: string): string {
  const parsed = new Date(`${date}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatBookingTime(time: string): string {
  const [hours, minutes] = time.split(':').map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return time;

  const period = hours >= 12 ? 'PM' : 'AM';
  const hour12 = hours % 12 || 12;
  return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
}

export function validateBookingPayload(body: unknown): {
  data?: BookingPayload;
  error?: string;
} {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid request body.' };
  }

  const record = body as Record<string, unknown>;
  const required = ['name', 'email', 'phone', 'service', 'date', 'time', 'location'] as const;

  for (const field of required) {
    if (typeof record[field] !== 'string' || !record[field].trim()) {
      return { error: `Missing or invalid field: ${field}` };
    }
  }

  const email = (record.email as string).trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Invalid email address.' };
  }

  const service = (record.service as string).trim();
  if (!isValidServiceId(service)) {
    return { error: 'Invalid service selected.' };
  }

  const message =
    typeof record.message === 'string' ? record.message.trim() : undefined;

  return {
    data: {
      name: (record.name as string).trim(),
      email,
      phone: (record.phone as string).trim(),
      service,
      date: (record.date as string).trim(),
      time: (record.time as string).trim(),
      location: (record.location as string).trim(),
      message: message || undefined,
    },
  };
}
