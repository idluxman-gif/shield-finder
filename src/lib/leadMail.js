import { esc, shopFooter, SITE_DOMAIN } from '@/lib/mail';
import { storeUrl } from '@/lib/shopLookup';

/** Email bodies for leads (growth plan G7, G9). Shared by /api/lead and /api/admin/forward-lead. */

export function claimLink(store) {
  return `${SITE_DOMAIN}/api/claim/?shopId=${encodeURIComponent(store.i)}`;
}

function row(label, value) {
  return `<tr><td style="padding:4px 12px 4px 0;vertical-align:top"><strong>${esc(label)}</strong></td><td style="padding:4px 0">${esc(value || '—')}</td></tr>`;
}

export function leadTable(lead) {
  return `<table cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.5">
    ${row('Name', lead.name)}
    ${row('Email', lead.email)}
    ${row('Phone', lead.phone)}
    ${row('Service', lead.applianceType)}
    ${lead.zip ? row('Zip', lead.zip) : ''}
    ${row('Message', lead.message)}
    ${row('Sent', lead.submittedAt)}
  </table>`;
}

function storeLine(s) {
  const phone = s.p ? ` &middot; <a href="tel:${esc(s.p.replace(/[^+\d]/g, ''))}">${esc(s.p)}</a>` : '';
  return `<li style="margin:0 0 8px"><a href="${storeUrl(s)}" style="color:#047857;font-weight:600">${esc(s.n)}</a>, ${esc(s.c)}${phone}</li>`;
}

export function customerAnswerHtml(lead, store, alternatives, { wrongListing = false } = {}) {
  const first = store && wrongListing
    ? `<p>We got your quote request${lead.city ? ` for ${esc(lead.city)}` : ''}.</p>
       <p>The listing you picked (${esc(store.n)}) may not do auto glass work. These auto glass shops are close to you. Call them for a price and a time slot:</p>`
    : store
    ? `<p>We got your quote request for <strong>${esc(store.n)}</strong> in ${esc(store.c)}.</p>
       ${store.p ? `<p style="font-size:18px"><strong>Call them now: <a href="tel:${esc(store.p.replace(/[^+\d]/g, ''))}" style="color:#047857">${esc(store.p)}</a></strong></p>` : ''}
       <p>A phone call is the quickest way to get a price and a time slot. Have your car year, make, model and VIN ready.</p>`
    : `<p>We got your request${lead.city ? ` for ${esc(lead.city)}` : ''}. These shops are close to you:</p>`;
  const list = alternatives.length
    ? `<p style="margin:20px 0 8px"><strong>${store && !wrongListing ? 'Two more shops near you:' : 'Auto glass shops near you:'}</strong></p><ul style="padding-left:18px;margin:0">${alternatives.map(storeLine).join('')}</ul>`
    : '';
  return `<div style="font-family:system-ui,-apple-system,sans-serif;max-width:560px;color:#0F172A;font-size:15px;line-height:1.6">
    <p>Hi ${esc(lead.name)},</p>
    ${first}
    ${list}
    <p style="margin-top:20px">Tip: ask if the shop bills your insurance directly and if it offers mobile service.</p>
    <p>ShieldFinder<br><a href="${SITE_DOMAIN}" style="color:#047857">${SITE_DOMAIN.replace('https://', '')}</a></p>
    <p style="font-size:12px;color:#6b7280;margin-top:24px">You get this one email because you sent a request on our site. We do not add you to a list.</p>
  </div>`;
}

export function shopForwardHtml(lead, store, toEmail, { test = false, originalDate = '' } = {}) {
  // Replies go to the customer (reply_to), so do not ask the shop to reply STOP.
  const footer = shopFooter(toEmail, { test, replyStop: false });
  if (!footer) return null;
  const when = originalDate
    ? `<p style="background:#FFFBEB;border:1px solid #FDE68A;border-radius:8px;padding:10px 14px;font-size:14px">The customer sent this request on <strong>${esc(originalDate)}</strong>. We did not send requests to shops before, so it reaches you late. The customer may still need help.</p>`
    : '';
  return `<div style="font-family:system-ui,-apple-system,sans-serif;max-width:560px;color:#0F172A;font-size:15px;line-height:1.6">
    <p>A customer asked <strong>${esc(store.n)}</strong> for a quote on ShieldFinder. Here is the request:</p>
    ${when}
    ${leadTable(lead)}
    <p>Reply to this email to answer the customer directly.</p>
    <p style="background:#F0FDF4;border:1px solid #BBF7D0;border-radius:8px;padding:12px 14px">
      This request is free.<br>
      Claim your listing (free) to get all requests direct: <a href="${claimLink(store)}" style="color:#047857;font-weight:600">${claimLink(store).replace('https://', '')}</a>
    </p>
    <p style="font-size:13px;color:#475569">Your listing: <a href="${storeUrl(store)}" style="color:#047857">${storeUrl(store).replace('https://', '')}</a></p>
    ${footer}
  </div>`;
}

