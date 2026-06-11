import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { validateBookingPayload } from '@/lib/booking';
import {
  buildAdminBookingEmail,
  buildClientBookingEmail,
} from '@/lib/emails/booking-emails';

const resend = new Resend(process.env.RESEND_API_KEY);

const ADMIN_EMAIL =
  process.env.ADMIN_EMAIL ?? 'admin@ecoluxautodetailing.com';

const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL ??
  'EcoLux Auto Detailing <bookings@ecoluxautodetailing.com>';

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { error: 'Email service is not configured. Add RESEND_API_KEY to .env.local.' },
      { status: 500 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const { data, error } = validateBookingPayload(body);
  if (error || !data) {
    return NextResponse.json({ error: error ?? 'Invalid booking data.' }, { status: 400 });
  }

  const adminEmail = buildAdminBookingEmail(data);
  const clientEmail = buildClientBookingEmail(data);

  try {
    const [adminResult, clientResult] = await Promise.all([
      resend.emails.send({
        from: FROM_EMAIL,
        to: [ADMIN_EMAIL],
        replyTo: data.email,
        subject: adminEmail.subject,
        html: adminEmail.html,
      }),
      resend.emails.send({
        from: FROM_EMAIL,
        to: [data.email],
        replyTo: ADMIN_EMAIL,
        subject: clientEmail.subject,
        html: clientEmail.html,
      }),
    ]);

    if (adminResult.error) {
      console.error('Admin email failed:', adminResult.error);
      return NextResponse.json(
        { error: 'Failed to send admin notification.' },
        { status: 502 }
      );
    }

    if (clientResult.error) {
      console.error('Client email failed:', clientResult.error);
      return NextResponse.json(
        { error: 'Booking received, but confirmation email could not be sent.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Booking email error:', err);
    return NextResponse.json(
      { error: 'Failed to send booking emails.' },
      { status: 500 }
    );
  }
}
