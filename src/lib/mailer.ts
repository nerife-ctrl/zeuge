import nodemailer from 'nodemailer';
import prisma from '@/lib/prisma';
import { formatOrderNumber } from '@/lib/pdfGenerator';

function escapeHtml(str: string): string {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

async function getTransporter() {
  const settingsDb = await prisma.setting.findMany({
    where: {
      key: {
        in: [
          'SMTP_HOST',
          'SMTP_PORT',
          'SMTP_USER',
          'SMTP_PASS',
          'SMTP_FROM',
          'HEADER_LOGO_IMAGE',
          'STYLE2_LOGO',
          'STORE_NAME',
          'NEXT_PUBLIC_STORE_NAME',
          'CONTACT_ADDRESS',
          'FOOTER_ADDRESS_1',
          'CONTACT_EMAIL_DISPLAY',
          'FOOTER_SUPPORT_EMAIL',
        ],
      },
    },
  });

  const settings = settingsDb.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {} as Record<string, string>);

  if (!settings.SMTP_HOST || !settings.SMTP_USER || !settings.SMTP_PASS) {
    throw new Error('SMTP-Konfiguration wurde in der Datenbank nicht gefunden.');
  }

  const transporter = nodemailer.createTransport({
    host: settings.SMTP_HOST,
    port: parseInt(settings.SMTP_PORT || '587', 10),
    secure: settings.SMTP_PORT === '465',
    auth: {
      user: settings.SMTP_USER,
      pass: settings.SMTP_PASS,
    },
  });

  const rawStore = settings.STORE_NAME || settings.NEXT_PUBLIC_STORE_NAME || process.env.NEXT_PUBLIC_STORE_NAME;
  const storeName = rawStore && !/lenha|silva dias|fahrrad/i.test(rawStore) ? rawStore : 'WERKZEUGE RASENMAHER';
  const rawEmail = settings.CONTACT_EMAIL_DISPLAY || settings.FOOTER_SUPPORT_EMAIL;
  const storeEmail = rawEmail && !/lenha|example\.com/i.test(rawEmail) ? rawEmail : 'info@rasenmaherwerkzeuge.de';
  const rawAddress = settings.CONTACT_ADDRESS || settings.FOOTER_ADDRESS_1;
  const storeAddress = rawAddress && !/cascais|portugal/i.test(rawAddress) ? rawAddress : 'Melchior-Huber-Str. 25, 85652 Pliening, Deutschland';
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://rasenmaherwerkzeuge.de').replace(/\/+$/, '');
  const logo = `${siteUrl}/logo-werkzeuge-rasenmaher.png`;

  return {
    transporter,
    from: settings.SMTP_FROM || `"${storeName}" <${settings.SMTP_USER || storeEmail}>`,
    logo,
    storeName,
    storeEmail,
    storeAddress,
    siteUrl,
  };
}

export async function sendEmail({
  to,
  subject,
  html,
  attachments,
  replyTo,
}: {
  to: string;
  subject: string;
  html: string;
  attachments?: any[];
  replyTo?: string;
}) {
  try {
    const { transporter, from } = await getTransporter();
    const info = await transporter.sendMail({
      from,
      to,
      replyTo,
      subject,
      html,
      attachments,
    });
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Fehler beim Senden der E-Mail:', error);
    return { success: false, error };
  }
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(price);

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('de-DE', { dateStyle: 'long' }).format(date);

const formatPaymentMethodDE = (method: string) => {
  switch (method?.toUpperCase()) {
    case 'BANK_TRANSFER':
      return 'Banküberweisung (Vorkasse)';
    case 'STRIPE':
      return 'Kredit- / Debitkarte';
    case 'PAYPAL':
      return 'PayPal';
    case 'KLARNA':
      return 'Klarna';
    default:
      return method || 'Vorkasse';
  }
};

function wrapEmailLayout(
  title: string,
  bodyHtml: string,
  branding: { logo: string; storeName: string; storeEmail: string; storeAddress: string; siteUrl: string }
) {
  return `<!DOCTYPE html>
<html lang="de">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background-color:#f5f5f4;font-family:Arial,Helvetica,sans-serif;color:#1c1917;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5f5f4;padding:24px 12px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e7e5e4;">
        <tr>
          <td style="background-color:#0B131E;padding:24px 28px;text-align:center;">
            <img src="${branding.logo}" alt="${escapeHtml(branding.storeName)}" style="max-height:44px;width:auto;" />
          </td>
        </tr>
        <tr>
          <td style="padding:28px;">
            <h1 style="margin:0 0 16px;font-size:20px;color:#0B131E;">${escapeHtml(title)}</h1>
            ${bodyHtml}
          </td>
        </tr>
        <tr>
          <td style="background-color:#0B131E;color:#d6d3d1;padding:20px 28px;font-size:12px;text-align:center;line-height:1.6;">
            <strong style="color:#F4A51C;">${escapeHtml(branding.storeName)}</strong><br/>
            ${escapeHtml(branding.storeAddress)}<br/>
            E-Mail: <a href="mailto:${escapeHtml(branding.storeEmail)}" style="color:#F4A51C;text-decoration:none;">${escapeHtml(branding.storeEmail)}</a> ·
            <a href="${branding.siteUrl}" style="color:#F4A51C;text-decoration:none;">${branding.siteUrl.replace(/^https?:\/\//, '')}</a>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export async function sendClientOrderConfirmation(order: any, userEmail: string, userName: string) {
  try {
    const branding = await getTransporter();
    const orderNum = formatOrderNumber(order);
    const items = Array.isArray(order.items) ? order.items : [];

    const itemsRows = items
      .map(
        (item: any) => `
      <tr>
        <td style="padding:10px 8px;border-bottom:1px solid #e7e5e4;font-size:13px;">${escapeHtml(item.product?.title || item.title || 'Produkt')}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #e7e5e4;text-align:center;font-size:13px;">${Number(item.quantity) || 1}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #e7e5e4;text-align:right;font-size:13px;font-weight:bold;">${formatPrice((Number(item.price) || 0) * (Number(item.quantity) || 1))}</td>
      </tr>`
      )
      .join('');

    const bodyHtml = `
      <p style="margin:0 0 14px;font-size:14px;line-height:1.6;">Hallo ${escapeHtml(userName || 'Kunde')},</p>
      <p style="margin:0 0 18px;font-size:14px;line-height:1.6;">
        vielen Dank für Ihre Bestellung bei <strong>${escapeHtml(branding.storeName)}</strong>! Wir haben Ihre Bestellung erhalten und bearbeiten sie schnellstmöglich.
      </p>
      <div style="background:#fafaf9;border:1px solid #e7e5e4;border-radius:8px;padding:14px 16px;margin-bottom:20px;font-size:13px;line-height:1.7;">
        <strong>Bestellnummer:</strong> ${escapeHtml(orderNum)}<br/>
        <strong>Bestelldatum:</strong> ${formatDate(new Date(order.createdAt || Date.now()))}<br/>
        <strong>Zahlungsart:</strong> ${escapeHtml(formatPaymentMethodDE(order.paymentMethod))}<br/>
        <strong>Gesamtbetrag:</strong> <span style="color:#D98E0E;font-weight:bold;">${formatPrice(Number(order.totalAmount) || 0)}</span>
      </div>
      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:20px;">
        <thead>
          <tr style="background:#0B131E;color:#ffffff;font-size:12px;">
            <th align="left" style="padding:10px 8px;">Artikel</th>
            <th align="center" style="padding:10px 8px;">Menge</th>
            <th align="right" style="padding:10px 8px;">Gesamt</th>
          </tr>
        </thead>
        <tbody>${itemsRows}</tbody>
      </table>
      <p style="margin:0;font-size:13px;color:#57534e;line-height:1.6;">
        Ihre Rechnung befindet sich im Anhang dieser E-Mail (sofern verfügbar). Bei Fragen antworten Sie einfach auf diese Nachricht.
      </p>`;

    const attachments: any[] = [];
    try {
      const { generateInvoicePDF } = await import('@/lib/pdfGenerator');
      const pdfBuffer = await generateInvoicePDF(order);
      attachments.push({
        filename: `Rechnung-${orderNum}.pdf`,
        content: pdfBuffer,
        contentType: 'application/pdf',
      });
    } catch (pdfErr) {
      console.warn('Rechnungs-PDF konnte nicht angehängt werden:', pdfErr);
    }

    return await sendEmail({
      to: userEmail,
      subject: `Bestellbestätigung ${orderNum} – ${branding.storeName}`,
      html: wrapEmailLayout(`Bestellbestätigung ${orderNum}`, bodyHtml, branding),
      attachments,
      replyTo: branding.storeEmail,
    });
  } catch (error) {
    console.error('Fehler bei sendClientOrderConfirmation:', error);
    return { success: false, error };
  }
}

export async function sendAdminOrderNotification(order: any, adminEmail: string, customerDetails: any) {
  try {
    const branding = await getTransporter();
    const orderNum = formatOrderNumber(order);
    const bodyHtml = `
      <p style="margin:0 0 14px;font-size:14px;">Eine neue Bestellung ist eingegangen:</p>
      <div style="background:#fafaf9;border:1px solid #e7e5e4;border-radius:8px;padding:14px 16px;font-size:13px;line-height:1.7;">
        <strong>Bestellnummer:</strong> ${escapeHtml(orderNum)}<br/>
        <strong>Kunde:</strong> ${escapeHtml(customerDetails?.name || customerDetails?.email || 'Kunde')}<br/>
        <strong>E-Mail:</strong> ${escapeHtml(customerDetails?.email || '-')}<br/>
        <strong>Zahlungsart:</strong> ${escapeHtml(formatPaymentMethodDE(order.paymentMethod))}<br/>
        <strong>Gesamtbetrag:</strong> <strong>${formatPrice(Number(order.totalAmount) || 0)}</strong>
      </div>`;

    return await sendEmail({
      to: adminEmail,
      subject: `Neue Bestellung ${orderNum} (${formatPrice(Number(order.totalAmount) || 0)})`,
      html: wrapEmailLayout(`Neue Bestellung ${orderNum}`, bodyHtml, branding),
    });
  } catch (error) {
    console.error('Fehler bei sendAdminOrderNotification:', error);
    return { success: false, error };
  }
}

export async function sendOrderStatusUpdate(order: any, userEmail: string, status: string) {
  try {
    const branding = await getTransporter();
    const orderNum = formatOrderNumber(order);

    const statusLabels: Record<string, string> = {
      PENDING: 'Ausstehend',
      PROCESSING: 'In Bearbeitung',
      SHIPPED: 'Versendet',
      DELIVERED: 'Zugestellt',
      CANCELLED: 'Storniert',
    };
    const label = statusLabels[status?.toUpperCase()] || status;

    const bodyHtml = `
      <p style="margin:0 0 14px;font-size:14px;line-height:1.6;">
        Der Status Ihrer Bestellung <strong>${escapeHtml(orderNum)}</strong> wurde aktualisiert:
      </p>
      <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:8px;padding:14px 16px;margin-bottom:18px;font-size:15px;font-weight:bold;color:#92400e;text-align:center;">
        Neuer Status: ${escapeHtml(label)}
      </div>
      <p style="margin:0;font-size:13px;color:#57534e;line-height:1.6;">
        Sie können den aktuellen Stand jederzeit über unsere Sendungsverfolgung einsehen.
      </p>`;

    return await sendEmail({
      to: userEmail,
      subject: `Bestellstatus ${orderNum}: ${label} – ${branding.storeName}`,
      html: wrapEmailLayout(`Status-Update zu Bestellung ${orderNum}`, bodyHtml, branding),
      replyTo: branding.storeEmail,
    });
  } catch (error) {
    console.error('Fehler bei sendOrderStatusUpdate:', error);
    return { success: false, error };
  }
}

export async function sendAbandonedCartRecoveryEmail(cart: any, userEmail: string, userName: string, checkoutUrl: string) {
  try {
    const branding = await getTransporter();
    const bodyHtml = `
      <p style="margin:0 0 14px;font-size:14px;line-height:1.6;">Hallo ${escapeHtml(userName || 'Kunde')},</p>
      <p style="margin:0 0 18px;font-size:14px;line-height:1.6;">
        Sie haben noch Artikel in Ihrem Warenkorb bei <strong>${escapeHtml(branding.storeName)}</strong>. Schließen Sie Ihre Bestellung jetzt bequem ab:
      </p>
      <p style="text-align:center;margin:22px 0;">
        <a href="${escapeHtml(checkoutUrl)}" style="display:inline-block;background:#F4A51C;color:#0B131E;font-weight:bold;text-decoration:none;padding:12px 26px;border-radius:8px;font-size:14px;">
          Zurück zum Warenkorb
        </a>
      </p>`;

    return await sendEmail({
      to: userEmail,
      subject: `Ihr Warenkorb wartet auf Sie – ${branding.storeName}`,
      html: wrapEmailLayout('Ihr Warenkorb bei WERKZEUGE RASENMAHER', bodyHtml, branding),
      replyTo: branding.storeEmail,
    });
  } catch (error) {
    console.error('Fehler bei sendAbandonedCartRecoveryEmail:', error);
    return { success: false, error };
  }
}

export async function sendReviewRequestEmail(order: any, userEmail: string, userName: string, storeUrl: string) {
  try {
    const branding = await getTransporter();
    const orderNum = formatOrderNumber(order);
    const bodyHtml = `
      <p style="margin:0 0 14px;font-size:14px;line-height:1.6;">Hallo ${escapeHtml(userName || 'Kunde')},</p>
      <p style="margin:0 0 18px;font-size:14px;line-height:1.6;">
        wir hoffen, Sie sind mit Ihrer Bestellung <strong>${escapeHtml(orderNum)}</strong> rundum zufrieden! Über eine kurze Bewertung würden wir uns sehr freuen.
      </p>
      <p style="text-align:center;margin:22px 0;">
        <a href="${escapeHtml(storeUrl)}" style="display:inline-block;background:#F4A51C;color:#0B131E;font-weight:bold;text-decoration:none;padding:12px 26px;border-radius:8px;font-size:14px;">
          Jetzt bewerten
        </a>
      </p>`;

    return await sendEmail({
      to: userEmail,
      subject: `Wie zufrieden sind Sie mit Ihrer Bestellung ${orderNum}?`,
      html: wrapEmailLayout('Ihre Meinung zählt!', bodyHtml, branding),
      replyTo: branding.storeEmail,
    });
  } catch (error) {
    console.error('Fehler bei sendReviewRequestEmail:', error);
    return { success: false, error };
  }
}

export async function sendLowStockAlertEmail(
  adminEmail: string,
  productTitle: string | null,
  currentStock: number,
  productId?: string | number | null,
  ..._extra: any[]
) {
  try {
    const branding = await getTransporter();
    const safeTitle = productTitle || 'Produkt';
    const bodyHtml = `
      <p style="margin:0 0 14px;font-size:14px;">Niedriger Lagerbestand erkannt:</p>
      <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:14px 16px;font-size:13px;line-height:1.7;">
        <strong>Produkt:</strong> ${escapeHtml(safeTitle)}<br/>
        <strong>Aktueller Bestand:</strong> ${currentStock}${productId != null ? `<br/><strong>ID:</strong> ${escapeHtml(String(productId))}` : ''}
      </div>`;

    return await sendEmail({
      to: adminEmail,
      subject: `Lagerbestand niedrig: ${safeTitle} (${currentStock})`,
      html: wrapEmailLayout('Warnung: Niedriger Lagerbestand', bodyHtml, branding),
    });
  } catch (error) {
    console.error('Fehler bei sendLowStockAlertEmail:', error);
    return { success: false, error };
  }
}

export async function sendAdminNewChatMessageEmail(
  adminEmail: string,
  senderName: string | null,
  senderEmail: string | null,
  messageContent: string,
  ..._extra: any[]
) {
  try {
    const branding = await getTransporter();
    const displaySender = senderName || senderEmail || 'Kunde';
    const bodyHtml = `
      <p style="margin:0 0 14px;font-size:14px;">Neue Chat-Nachricht von <strong>${escapeHtml(displaySender)}</strong>:</p>
      <div style="background:#fafaf9;border:1px solid #e7e5e4;border-radius:8px;padding:14px 16px;font-size:13px;line-height:1.6;">
        ${escapeHtml(messageContent)}
      </div>`;

    return await sendEmail({
      to: adminEmail,
      subject: `Neue Chat-Nachricht von ${displaySender}`,
      html: wrapEmailLayout('Neue Kundenanfrage im Chat', bodyHtml, branding),
      replyTo: senderEmail || undefined,
    });
  } catch (error) {
    console.error('Fehler bei sendAdminNewChatMessageEmail:', error);
    return { success: false, error };
  }
}

export async function sendNewsletterWelcomeEmail(userEmail: string) {
  try {
    const branding = await getTransporter();
    const bodyHtml = `
      <p style="margin:0 0 14px;font-size:14px;line-height:1.6;">Herzlich willkommen beim <strong>${escapeHtml(branding.storeName)}</strong> Newsletter!</p>
      <p style="margin:0 0 14px;font-size:14px;line-height:1.6;">
        Ab sofort erhalten Sie exklusive Angebote, Rabattaktionen sowie Neuheiten rund um Rasenmäher, Mähroboter, Stromerzeuger und Profi-Werkzeuge direkt in Ihr Postfach.
      </p>`;

    return await sendEmail({
      to: userEmail,
      subject: `Willkommen beim ${branding.storeName} Newsletter!`,
      html: wrapEmailLayout('Willkommen im Newsletter!', bodyHtml, branding),
      replyTo: branding.storeEmail,
    });
  } catch (error) {
    console.error('Fehler bei sendNewsletterWelcomeEmail:', error);
    return { success: false, error };
  }
}

export async function sendAdminAlertEmail({
  to,
  subject,
  title,
  message,
  details,
}: {
  to?: string;
  subject?: string;
  title?: string;
  message: string;
  details?: Record<string, any>;
}) {
  try {
    const branding = await getTransporter();
    const finalSubject = subject || title || 'Admin-Benachrichtigung';
    const detailsHtml = details
      ? `<pre style="background:#fafaf9;border:1px solid #e7e5e4;border-radius:8px;padding:12px;font-size:12px;overflow:auto;margin-top:12px;">${escapeHtml(JSON.stringify(details, null, 2))}</pre>`
      : '';
    const bodyHtml = `<p style="margin:0;font-size:14px;line-height:1.6;">${escapeHtml(message)}</p>${detailsHtml}`;
    return await sendEmail({
      to: to || branding.storeEmail,
      subject: finalSubject,
      html: wrapEmailLayout(title || finalSubject, bodyHtml, branding),
    });
  } catch (error) {
    console.error('Fehler bei sendAdminAlertEmail:', error);
    return { success: false, error };
  }
}
