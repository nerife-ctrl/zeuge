import PDFDocument from 'pdfkit';
import prisma from '@/lib/prisma';
import fs from 'fs';
import path from 'path';

// Unified order number format used across invoices, emails, and storefront
export function formatOrderNumber(order: { id: string; orderNumber?: string | null }): string {
  if (order.orderNumber && order.orderNumber.trim()) {
    return order.orderNumber.trim();
  }
  return `WR-${order.id.slice(0, 8).toUpperCase()}`;
}

// Format currency according to German locale (de-DE)
const formatPrice = (price: number) => {
  return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(price);
};

// Format date in German (de-DE)
const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('de-DE', { dateStyle: 'long' }).format(date);
};

const formatPaymentMethod = (method: string) => {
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

const formatOrderStatus = (status: string) => {
  switch (status?.toUpperCase()) {
    case 'PENDING':
      return 'Ausstehend';
    case 'PROCESSING':
      return 'In Bearbeitung';
    case 'SHIPPED':
      return 'Versendet';
    case 'DELIVERED':
      return 'Zugestellt';
    case 'CANCELLED':
      return 'Storniert';
    default:
      return status || 'In Bearbeitung';
  }
};

export async function generateInvoicePDF(order: any): Promise<Buffer> {
  let logoBuffer: Buffer | null = null;
  let storeName = 'WERKZEUGE RASENMAHER';
  const companyName = 'WERKZEUGE RASENMAHER';
  let companyAddress = 'Melchior-Huber-Str. 25, 85652 Pliening, Deutschland';
  let companyEmail = 'info@rasenmaherwerkzeuge.de';

  try {
    const settingsDb = await prisma.setting.findMany({
      where: {
        key: {
          in: [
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
    const sMap = settingsDb.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {} as Record<string, string>);

    if (sMap.STORE_NAME && !/lenha|silva dias|fahrrad/i.test(sMap.STORE_NAME)) storeName = sMap.STORE_NAME;
    else if (sMap.NEXT_PUBLIC_STORE_NAME && !/lenha|silva dias|fahrrad/i.test(sMap.NEXT_PUBLIC_STORE_NAME)) storeName = sMap.NEXT_PUBLIC_STORE_NAME;

    if (sMap.CONTACT_ADDRESS && !/cascais|portugal/i.test(sMap.CONTACT_ADDRESS)) companyAddress = sMap.CONTACT_ADDRESS;
    else if (sMap.FOOTER_ADDRESS_1 && !/cascais|portugal/i.test(sMap.FOOTER_ADDRESS_1)) companyAddress = sMap.FOOTER_ADDRESS_1;

    if (sMap.CONTACT_EMAIL_DISPLAY && !/lenha|example\.com/i.test(sMap.CONTACT_EMAIL_DISPLAY)) companyEmail = sMap.CONTACT_EMAIL_DISPLAY;
    else if (sMap.FOOTER_SUPPORT_EMAIL && !/lenha|example\.com/i.test(sMap.FOOTER_SUPPORT_EMAIL)) companyEmail = sMap.FOOTER_SUPPORT_EMAIL;
  } catch {
    // ignore
  }

  // Primary local brand logo: public/logo-werkzeuge-rasenmaher.png
  const candidatePaths = [
    path.join(process.cwd(), 'public', 'logo-werkzeuge-rasenmaher.png'),
    path.join(process.cwd(), 'public', 'favicon-werkzeuge-rasenmaher.png'),
  ];
  for (const p of candidatePaths) {
    try {
      if (fs.existsSync(/*turbopackIgnore: true*/ p)) {
        logoBuffer = fs.readFileSync(/*turbopackIgnore: true*/ p);
        break;
      }
    } catch {}
  }

  const orderNumber = formatOrderNumber(order);

  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 50, size: 'A4' });
      const chunks: Buffer[] = [];

      doc.on('data', (chunk) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', (err) => reject(err));

      // Customer details extraction
      let customerName = 'Kunde';
      let customerEmail = order.user?.email || '';
      let customerPhone = '';
      let customerAddress = '';
      let shippingCost = 0;
      let shippingMethodName = '';

      if (order.destinationAddress) {
        try {
          const parsed =
            typeof order.destinationAddress === 'string'
              ? JSON.parse(order.destinationAddress)
              : order.destinationAddress;

          const billing = parsed.billing || parsed;
          const shipping = parsed.shipping || billing;

          const fn = billing.firstName || shipping.firstName || '';
          const ln = billing.lastName || shipping.lastName || '';
          if (fn || ln) customerName = `${fn} ${ln}`.trim();
          if (billing.email) customerEmail = billing.email;
          if (billing.phone) customerPhone = billing.phone;

          const addrParts = [
            billing.address || shipping.address,
            [billing.postalCode || shipping.postalCode, billing.city || shipping.city].filter(Boolean).join(' '),
            billing.country || shipping.country,
          ].filter(Boolean);
          customerAddress = addrParts.join(', ');

          if (parsed.shippingCost !== undefined) shippingCost = Number(parsed.shippingCost) || 0;
          if (parsed.shippingMethod) shippingMethodName = String(parsed.shippingMethod);
        } catch {
          customerAddress = String(order.destinationAddress);
        }
      }

      // 1. Header with dark badge behind transparent logo
      const headerTop = 45;
      if (logoBuffer) {
        try {
          doc.save();
          doc.roundedRect(50, headerTop, 165, 48, 6).fill('#0B131E');
          doc.restore();
          doc.image(logoBuffer, 58, headerTop + 6, { fit: [149, 36], align: 'center', valign: 'center' });
        } catch {
          doc.fillColor('#F4A51C').fontSize(16).font('Helvetica-Bold').text(storeName, 50, headerTop + 12);
        }
      } else {
        doc.fillColor('#F4A51C').fontSize(16).font('Helvetica-Bold').text(storeName, 50, headerTop + 12);
      }

      doc
        .fillColor('#0B131E')
        .font('Helvetica-Bold')
        .fontSize(22)
        .text('RECHNUNG', 230, headerTop, { align: 'right' })
        .font('Helvetica-Bold')
        .fontSize(9)
        .fillColor('#334155')
        .text(companyName, 230, headerTop + 26, { align: 'right' })
        .font('Helvetica')
        .fontSize(8.5)
        .fillColor('#64748b')
        .text(companyAddress, 230, headerTop + 38, { align: 'right' })
        .text(`E-Mail: ${companyEmail} | www.rasenmaherwerkzeuge.de`, 230, headerTop + 50, { align: 'right' });

      // 2. Order & Customer Info
      doc
        .fillColor('#0B131E')
        .font('Helvetica-Bold')
        .fontSize(13)
        .text('Bestell- & Rechnungsdaten', 50, 125);

      doc.strokeColor('#e2e8f0').lineWidth(1).moveTo(50, 143).lineTo(545, 143).stroke();

      const infoTop = 155;

      // Left column: Single unified Order/Invoice Number
      doc
        .fontSize(9)
        .font('Helvetica')
        .fillColor('#64748b')
        .text('Bestell- / Rechnungsnr.:', 50, infoTop)
        .font('Helvetica-Bold')
        .fillColor('#0B131E')
        .text(orderNumber, 165, infoTop)

        .font('Helvetica')
        .fillColor('#64748b')
        .text('Rechnungsdatum:', 50, infoTop + 16)
        .fillColor('#0B131E')
        .text(formatDate(new Date(order.createdAt || Date.now())), 165, infoTop + 16)

        .fillColor('#64748b')
        .text('Zahlungsart:', 50, infoTop + 32)
        .font('Helvetica-Bold')
        .fillColor('#D98E0E')
        .text(formatPaymentMethod(order.paymentMethod), 165, infoTop + 32)

        .font('Helvetica')
        .fillColor('#64748b')
        .text('Bestellstatus:', 50, infoTop + 48)
        .fillColor('#0B131E')
        .text(formatOrderStatus(order.status), 165, infoTop + 48);

      // Right column: Customer
      doc
        .font('Helvetica-Bold')
        .fillColor('#0B131E')
        .text('Rechnungsadresse:', 330, infoTop)
        .font('Helvetica')
        .fillColor('#334155')
        .text(customerName, 330, infoTop + 16)
        .text(customerEmail, 330, infoTop + 30);

      let rightY = infoTop + 44;
      if (customerPhone) {
        doc.text(`Tel.: ${customerPhone}`, 330, rightY);
        rightY += 14;
      }
      if (customerAddress) {
        doc.text(customerAddress, 330, rightY, { width: 215 });
      }

      // 3. Items Table
      const tableTop = 245;
      doc.rect(50, tableTop, 495, 24).fill('#0B131E');
      doc
        .fillColor('#ffffff')
        .font('Helvetica-Bold')
        .fontSize(9)
        .text('Artikel', 58, tableTop + 7, { width: 260 })
        .text('Menge', 325, tableTop + 7, { width: 50, align: 'center' })
        .text('Einzelpreis', 380, tableTop + 7, { width: 75, align: 'right' })
        .text('Gesamt', 460, tableTop + 7, { width: 78, align: 'right' });

      let y = tableTop + 32;
      const items = Array.isArray(order.items) ? order.items : [];
      let itemsSubtotal = 0;

      for (const item of items) {
        const title = item.product?.title || item.title || 'Produkt';
        const qty = Number(item.quantity) || 1;
        const unitPrice = Number(item.price) || 0;
        const lineTotal = qty * unitPrice;
        itemsSubtotal += lineTotal;

        if (y > 700) {
          doc.addPage();
          y = 50;
        }

        doc
          .fillColor('#1e293b')
          .font('Helvetica')
          .fontSize(9)
          .text(title, 58, y, { width: 260 })
          .text(String(qty), 325, y, { width: 50, align: 'center' })
          .text(formatPrice(unitPrice), 380, y, { width: 75, align: 'right' })
          .font('Helvetica-Bold')
          .text(formatPrice(lineTotal), 460, y, { width: 78, align: 'right' });

        y += 24;
        doc.strokeColor('#f1f5f9').lineWidth(0.75).moveTo(50, y - 5).lineTo(545, y - 5).stroke();
      }

      // 4. Totals
      const total = Number(order.totalAmount) || itemsSubtotal + shippingCost;
      y += 12;

      doc
        .font('Helvetica')
        .fontSize(9.5)
        .fillColor('#475569')
        .text('Zwischensumme:', 350, y, { width: 105, align: 'right' })
        .fillColor('#0B131E')
        .text(formatPrice(itemsSubtotal), 460, y, { width: 78, align: 'right' });

      y += 18;
      doc
        .fillColor('#475569')
        .text(shippingMethodName ? `Versand (${shippingMethodName}):` : 'Versandkosten:', 300, y, { width: 155, align: 'right' })
        .fillColor('#0B131E')
        .text(shippingCost === 0 ? 'Kostenlos' : formatPrice(shippingCost), 460, y, { width: 78, align: 'right' });

      y += 22;
      doc.strokeColor('#0B131E').lineWidth(1.2).moveTo(350, y - 4).lineTo(545, y - 4).stroke();

      doc
        .font('Helvetica-Bold')
        .fontSize(11)
        .fillColor('#0B131E')
        .text('Gesamtbetrag (inkl. MwSt.):', 280, y + 4, { width: 175, align: 'right' })
        .fillColor('#D98E0E')
        .text(formatPrice(total), 460, y + 4, { width: 78, align: 'right' });

      // 5. Footer
      doc
        .font('Helvetica')
        .fontSize(8)
        .fillColor('#64748b')
        .text(
          `Vielen Dank für Ihre Bestellung bei ${companyName}! Bei Fragen erreichen Sie uns unter ${companyEmail}.`,
          50,
          760,
          { align: 'center', width: 495 }
        )
        .text(`${companyName} · ${companyAddress} · www.rasenmaherwerkzeuge.de`, 50, 774, {
          align: 'center',
          width: 495,
        });

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}
