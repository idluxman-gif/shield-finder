import { esc, sendEmail, ALERTS_FROM, SITE_DOMAIN } from '@/lib/mail';
import { findStoreById, storeUrl } from '@/lib/shopLookup';
import { stateNames } from '@/data/shops';

/**
 * Free claim for ShieldFinder shops (growth plan G9 link target).
 * Served from the API on purpose: SF pages are frozen until 2027-01-22.
 * GET  /api/claim/?shopId=...  -> small HTML form
 * POST /api/claim/             -> saves claim:sf:{id}, emails Ido
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function html(body, status = 200) {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Claim your listing | ShieldFinder</title></head>` +
    `<body style="font-family:Inter,system-ui,sans-serif;background:#F0F9FF;margin:0;color:#0C1A2E"><div style="max-width:520px;margin:0 auto;padding:36px 20px">` +
    `<p style="margin:0 0 20px"><a href="${SITE_DOMAIN}/" style="color:#0369A1;font-weight:800;text-decoration:none">ShieldFinder</a></p>${body}</div></body></html>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}

const input = 'display:block;width:100%;box-sizing:border-box;padding:10px 12px;margin:4px 0 14px;border:1px solid #CBD5E1;border-radius:8px;font-size:15px';

export async function GET(request) {
  const shop = findStoreById(new URL(request.url).searchParams.get('shopId'));
  if (!shop) return html('<h1 style="font-size:24px">Listing not found</h1><p>Open your shop page on ShieldFinder and use the link from our email.</p>', 404);
  return html(`
    <h1 style="font-size:26px;margin:0 0 6px">Claim your free listing</h1>
    <p style="margin:0 0 6px;font-size:16px"><strong>${esc(shop.n)}</strong></p>
    <p style="margin:0 0 20px;color:#475569;font-size:14px">${esc(shop.a)} &middot; <a href="${storeUrl(shop)}" style="color:#0369A1">see listing</a></p>
    <p style="font-size:14px;line-height:1.6;color:#334155">Free: customer quote requests sent to your email, and corrections to your listing. No card needed.</p>
    <form method="post" action="/api/claim/" style="background:#fff;border:1px solid #E2E8F0;border-radius:12px;padding:20px">
      <input type="hidden" name="shopId" value="${esc(shop.i)}">
      <label>Your name<input name="name" required maxlength="120" style="${input}"></label>
      <label>Your role<input name="role" placeholder="Owner, manager..." maxlength="80" style="${input}"></label>
      <label>Work email<input name="email" type="email" required maxlength="200" style="${input}"></label>
      <label>Phone<input name="phone" maxlength="40" style="${input}"></label>
      <div style="display:none"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
      <label style="display:flex;gap:8px;align-items:flex-start;font-size:14px;margin:0 0 16px"><input type="checkbox" name="owner" value="yes" required> I am the owner or a manager of this shop.</label>
      <button type="submit" style="width:100%;background:#0369A1;color:#fff;border:none;border-radius:8px;padding:12px;font-size:16px;font-weight:700;cursor:pointer">Claim my listing</button>
    </form>
    <p style="font-size:12px;color:#64748B;margin-top:14px">We check each claim by hand before we send requests to the new email.</p>`);
}

export async function POST(request) {
  let form;
  try { form = await request.formData(); } catch { return html('<p>Bad request.</p>', 400); }
  if (form.get('website')) return html('<h1 style="font-size:24px">Thank you</h1>');
  const shop = findStoreById(form.get('shopId'));
  const name = String(form.get('name') || '').trim().slice(0, 120);
  const email = String(form.get('email') || '').trim().toLowerCase().slice(0, 200);
  if (!shop || !name || !EMAIL_RE.test(email) || form.get('owner') !== 'yes') {
    return html('<h1 style="font-size:24px">Please try again</h1><p>Name, a valid email and the owner box are needed.</p>', 400);
  }
  const claim = {
    name,
    role: String(form.get('role') || '').slice(0, 80),
    email,
    phone: String(form.get('phone') || '').slice(0, 40),
    status: 'pending',
    at: new Date().toISOString(),
  };
  try {
    const { getKvClient } = await import('@/lib/kv');
    await getKvClient().set(`claim:sf:${shop.i}`, claim);
  } catch (err) {
    console.error('[claim] kv error:', err?.message || err);
    return html('<h1 style="font-size:24px">Something went wrong</h1><p>Please email info@shieldfinder.com.</p>', 500);
  }
  const to = process.env.LEAD_NOTIFICATION_EMAIL_SF;
  if (to) {
    await sendEmail({
      from: ALERTS_FROM,
      to,
      subject: `New claim: ${shop.n} (${shop.c}, ${shop.s})`,
      html: `<p>New free claim on ShieldFinder.</p><p><strong>${esc(shop.n)}</strong>, ${esc(shop.c)}, ${esc(stateNames[shop.s] || shop.s)} (id ${esc(shop.i)})<br><a href="${storeUrl(shop)}">${storeUrl(shop)}</a></p>
        <p>Name: ${esc(claim.name)}<br>Role: ${esc(claim.role || '—')}<br>Email: ${esc(claim.email)}<br>Phone: ${esc(claim.phone || '—')}</p>
        <p>Check it (call the shop phone on the listing), then approve with /api/admin/claim/ (ADMIN_SECRET).</p>`,
    });
  }
  console.log(`[claim] sf shop=${shop.i}`);
  return html(`<h1 style="font-size:26px;margin:0 0 10px">Thank you, ${esc(name)}</h1>
    <p style="font-size:16px;line-height:1.6">We got your claim for <strong>${esc(shop.n)}</strong>. We check it by hand, then send customer requests for your shop to ${esc(email)}.</p>
    <p><a href="${storeUrl(shop)}" style="color:#0369A1;font-weight:700">Back to your listing</a></p>`);
}
