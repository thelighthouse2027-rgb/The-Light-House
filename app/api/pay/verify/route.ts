import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

function extractGatewayToken(data: Record<string, unknown>): string | null {
  const topSof = data?.sourceOfFunds as Record<string, unknown> | undefined;
  if (typeof topSof?.token === 'string' && topSof.token.trim()) return topSof.token.trim();
  if (typeof data?.token === 'string' && data.token.trim()) return data.token.trim();

  const txs = Array.isArray(data?.transaction) ? data.transaction : [];
  for (let i = txs.length - 1; i >= 0; i--) {
    const tx = txs[i] as Record<string, unknown> | undefined;
    const txSof = tx?.sourceOfFunds as Record<string, unknown> | undefined;
    if (typeof txSof?.token === 'string' && txSof.token.trim()) return txSof.token.trim();
    if (typeof tx?.token === 'string' && tx.token.trim()) return tx.token.trim();
  }
  return null;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const orderId = searchParams.get('orderId') || '';
    const metaParam = searchParams.get('m') || '';

    if (!/^LH-\d+$/.test(orderId)) {
      return NextResponse.json(
        { success: false, paid: false, error: 'Invalid orderId' },
        { status: 400 }
      );
    }

    const host = process.env.QNB_MPGS_HOST || 'qnbalahli.test.gateway.mastercard.com';
    const version = process.env.QNB_API_VERSION || '100';
    const merchantId = process.env.QNB_MERCHANT_ID || 'NWTOKEN';
    const username = process.env.QNB_API_USERNAME || `merchant.${merchantId}`;
    const password = process.env.QNB_API_PASSWORD;

    if (!password) {
      return NextResponse.json(
        { success: false, paid: false, error: 'Missing QNB_API_PASSWORD' },
        { status: 500 }
      );
    }

    const authHeader = 'Basic ' + Buffer.from(`${username}:${password}`).toString('base64');
    const endpoint = `https://${host}/api/rest/version/${version}/merchant/${merchantId}/order/${encodeURIComponent(orderId)}`;

    const res = await fetch(endpoint, {
      method: 'GET',
      headers: { Authorization: authHeader },
      cache: 'no-store',
    });

    const data = (await res.json()) as Record<string, unknown>;
    const status = String(data?.status || 'UNKNOWN').toUpperCase();
    const paid = res.ok && status === 'CAPTURED';
    const savedToken = paid ? extractGatewayToken(data) : null;

    const cookieStore = await cookies();
    const sentOrdersRaw = cookieStore.get('lh_emailed_orders')?.value || '';
    const sentOrders = sentOrdersRaw ? sentOrdersRaw.split(',') : [];
    let shouldMarkEmailed = false;

    // إرسال إيميل تلقائي فوراً عند تأكيد الدفع CAPTURED
    if (paid && process.env.RESEND_API_KEY && !sentOrders.includes(orderId)) {
      let meta: Record<string, unknown> = {};
      if (metaParam) {
        try {
          meta = JSON.parse(Buffer.from(metaParam, 'base64url').toString('utf8'));
        } catch {
          meta = {};
        }
      }

      const bookingType = escapeHtml(String(meta.bt || 'Online Payment'));
      const customerName = escapeHtml(String(meta.cn || 'غير محدد'));
      const customerEmail = escapeHtml(String(meta.ce || 'غير محدد'));
      const customerWhatsapp = escapeHtml(String(meta.cw || 'غير محدد'));
      const tripTitle = escapeHtml(String(meta.tt || data?.description || 'Diving / Safari Trip'));
      const tripDate = escapeHtml(String(meta.td || 'غير محدد'));
      const guestsBreakdown = escapeHtml(String(meta.gb || 'غير محدد'));
      const notes = escapeHtml(String(meta.nt || '-'));
      const eurAmount = meta.eu ? `${escapeHtml(String(meta.eu))} EUR` : '';
      const paidEgp = `${escapeHtml(String(data?.amount ?? ''))} ${escapeHtml(String(data?.currency ?? 'EGP'))}`;

      try {
        const mailRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'The Light House <onboarding@resend.dev>',
            to: ['thelighthouse2027@gmail.com'],
            subject: `✅ حجز مدفوع جديد (${orderId}) - ${String(meta.cn || 'Customer')}`,
            html: `
              <div dir="rtl" style="font-family: Arial, sans-serif; line-height: 1.7; color: #111; max-width: 600px; margin: auto; border: 1px solid #e5e7eb; border-radius: 12px; padding: 20px;">
                <h2 style="color: #059669; margin-top: 0;">✅ تم استلام دفعة جديدة بنجاح (CAPTURED)</h2>
                <p style="color: #4b5563; font-size: 14px;">تم تأكيد العملية تلقائياً عبر بوابة QNB:</p>
                <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                  <tr><td style="padding: 10px; border: 1px solid #e5e7eb; background: #f9fafb; width: 38%;"><strong>رقم الطلب (Order ID):</strong></td><td style="padding: 10px; border: 1px solid #e5e7eb; font-family: monospace;">${escapeHtml(orderId)}</td></tr>
                  <tr><td style="padding: 10px; border: 1px solid #e5e7eb; background: #f9fafb;"><strong>المبلغ المدفوع:</strong></td><td style="padding: 10px; border: 1px solid #e5e7eb;"><strong>${paidEgp}</strong> ${eurAmount ? `(${eurAmount})` : ''}</td></tr>
                  <tr><td style="padding: 10px; border: 1px solid #e5e7eb; background: #f9fafb;"><strong>نوع الحجز:</strong></td><td style="padding: 10px; border: 1px solid #e5e7eb;">${bookingType}</td></tr>
                  <tr><td style="padding: 10px; border: 1px solid #e5e7eb; background: #f9fafb;"><strong>الرحلة / التفاصيل:</strong></td><td style="padding: 10px; border: 1px solid #e5e7eb;">${tripTitle}</td></tr>
                  <tr><td style="padding: 10px; border: 1px solid #e5e7eb; background: #f9fafb;"><strong>اسم العميل:</strong></td><td style="padding: 10px; border: 1px solid #e5e7eb;">${customerName}</td></tr>
                  <tr><td style="padding: 10px; border: 1px solid #e5e7eb; background: #f9fafb;"><strong>واتساب / هاتف:</strong></td><td style="padding: 10px; border: 1px solid #e5e7eb;">${customerWhatsapp}</td></tr>
                  <tr><td style="padding: 10px; border: 1px solid #e5e7eb; background: #f9fafb;"><strong>إيميل العميل:</strong></td><td style="padding: 10px; border: 1px solid #e5e7eb;">${customerEmail}</td></tr>
                  <tr><td style="padding: 10px; border: 1px solid #e5e7eb; background: #f9fafb;"><strong>عدد الأفراد:</strong></td><td style="padding: 10px; border: 1px solid #e5e7eb;">${guestsBreakdown}</td></tr>
                  <tr><td style="padding: 10px; border: 1px solid #e5e7eb; background: #f9fafb;"><strong>التاريخ:</strong></td><td style="padding: 10px; border: 1px solid #e5e7eb;">${tripDate}</td></tr>
                  <tr><td style="padding: 10px; border: 1px solid #e5e7eb; background: #f9fafb;"><strong>ملاحظات / مرجع:</strong></td><td style="padding: 10px; border: 1px solid #e5e7eb;">${notes}</td></tr>
                </table>
              </div>
            `,
          }),
        });

        if (mailRes.ok) {
          shouldMarkEmailed = true;
        }
      } catch (mailErr) {
        console.error('Resend email error:', mailErr);
      }
    }

    const response = NextResponse.json({
      success: res.ok,
      paid,
      status,
      orderId,
      amount: data?.amount ?? null,
      currency: data?.currency ?? null,
      savedToken,
    });

    if (shouldMarkEmailed) {
      const updatedOrders = Array.from(new Set([orderId, ...sentOrders])).slice(0, 20);
      response.cookies.set('lh_emailed_orders', updatedOrders.join(','), {
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 30,
      });
    }

    if (savedToken) {
      const existingRaw = cookieStore.get('lh_qnb_tokens')?.value || '[]';
      let existingTokens: string[] = [];
      try {
        const parsed = JSON.parse(existingRaw);
        if (Array.isArray(parsed)) {
          existingTokens = parsed.filter((t): t is string => typeof t === 'string' && t.length > 0);
        }
      } catch {
        existingTokens = [];
      }

      const updatedTokens = Array.from(new Set([savedToken, ...existingTokens])).slice(0, 5);
      response.cookies.set('lh_qnb_tokens', JSON.stringify(updatedTokens), {
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 180,
      });
    }

    return response;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Verification failed';
    return NextResponse.json({ success: false, paid: false, error: message }, { status: 500 });
  }
}
