import {
  BookingPayload,
  formatBookingDate,
  formatBookingTime,
} from '@/lib/booking';
import { getServiceLabel } from '@/lib/services';

const brandStyles = {
  bg: '#1A1A1A',
  gold: '#C9A84C',
  silver: '#C0C0C0',
  white: '#FFFFFF',
};

function emailShell(title: string, body: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#111111;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#111111;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:${brandStyles.bg};border:1px solid #333;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px 16px;text-align:center;border-bottom:1px solid #333;">
                <p style="margin:0;font-size:22px;font-weight:bold;color:${brandStyles.gold};letter-spacing:0.5px;">
                  EcoLux Auto Detailing
                </p>
                <p style="margin:8px 0 0;font-size:13px;color:${brandStyles.silver};">
                  Premium care. Eco-conscious results.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;">
                ${body}
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px;background-color:#111111;border-top:1px solid #333;text-align:center;">
                <p style="margin:0;font-size:12px;color:${brandStyles.silver};">
                  © ${new Date().getFullYear()} EcoLux Auto Detailing. All rights reserved.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
  `.trim();
}

function detailRow(label: string, value: string): string {
  return `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #2a2a2a;color:${brandStyles.silver};font-size:14px;width:140px;vertical-align:top;">
        ${label}
      </td>
      <td style="padding:10px 0;border-bottom:1px solid #2a2a2a;color:${brandStyles.white};font-size:14px;vertical-align:top;">
        ${value}
      </td>
    </tr>
  `;
}

export function buildAdminBookingEmail(booking: BookingPayload) {
  const service = getServiceLabel(booking.service);
  const date = formatBookingDate(booking.date);
  const time = formatBookingTime(booking.time);
  const notes = booking.message || 'None';

  const body = `
    <h1 style="margin:0 0 8px;font-size:22px;color:${brandStyles.white};">New Booking Request</h1>
    <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:${brandStyles.silver};">
      A client submitted a new detailing appointment request through your website.
    </p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
      ${detailRow('Client', booking.name)}
      ${detailRow('Email', `<a href="mailto:${booking.email}" style="color:${brandStyles.gold};text-decoration:none;">${booking.email}</a>`)}
      ${detailRow('Phone', `<a href="tel:${booking.phone}" style="color:${brandStyles.gold};text-decoration:none;">${booking.phone}</a>`)}
      ${detailRow('Service', service)}
      ${detailRow('Preferred Date', date)}
      ${detailRow('Preferred Time', time)}
      ${detailRow('Location', booking.location)}
      ${detailRow('Notes', notes)}
    </table>
    <p style="margin:24px 0 0;font-size:14px;color:${brandStyles.silver};">
      Reply to the client within two hours to confirm the appointment.
    </p>
  `;

  return {
    subject: `New Booking — ${booking.name} (${service})`,
    html: emailShell('New Booking Request', body),
  };
}

export function buildClientBookingEmail(booking: BookingPayload) {
  const service = getServiceLabel(booking.service);
  const date = formatBookingDate(booking.date);
  const time = formatBookingTime(booking.time);

  const body = `
    <h1 style="margin:0 0 8px;font-size:22px;color:${brandStyles.white};">Request Received</h1>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:${brandStyles.silver};">
      Hi ${booking.name},
    </p>
    <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:${brandStyles.silver};">
      Thank you — your EcoLux detailing request is in our queue. We will confirm your appointment within two hours.
    </p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:24px;">
      ${detailRow('Service', service)}
      ${detailRow('Preferred Date', date)}
      ${detailRow('Preferred Time', time)}
      ${detailRow('Location', booking.location)}
    </table>
    <p style="margin:0;font-size:14px;line-height:1.6;color:${brandStyles.silver};">
      If you need to update your request, reply to this email or call us directly.
    </p>
  `;

  return {
    subject: 'Your EcoLux Detailing Request — Received',
    html: emailShell('Booking Confirmation', body),
  };
}
