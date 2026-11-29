import nodemailer from 'nodemailer';
import type { Transporter } from 'nodemailer';
import { site } from './site';

export type Lead = {
  formType: 'contact' | 'audit';
  name: string;
  email: string;
  phone?: string;
  company?: string;
  industry?: string;
  goals?: string[];
  need?: string;
  dealSize?: string;
  budget?: string;
  message: string;
  page?: string;
  attribution?: Record<string, string>;
};

export function mailConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

let transporter: Transporter | null = null;
function getTransport() {
  if (transporter) return transporter;
  const port = Number(process.env.SMTP_PORT || 465);
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  return transporter;
}

const esc = (v: unknown) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const C = { bg: '#E6E9EC', sheet: '#FFFFFF', ink: '#172030', slate: '#586273', lapis: '#2C4A94', saffron: '#D99A2B' };

function shell(inner: string, preheader: string) {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:${C.bg};font-family:Arial,Helvetica,sans-serif;color:${C.ink}">
<span style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg};padding:28px 12px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
<tr><td style="padding:0 6px 18px;font-size:24px;font-weight:800;letter-spacing:-0.5px;color:${C.ink}">
<span style="color:${C.lapis}">v</span>leads<span style="color:${C.saffron}">.</span></td></tr>
<tr><td style="background:${C.sheet};border-radius:18px;padding:28px 28px 24px">${inner}</td></tr>
<tr><td style="padding:18px 6px;font-size:12px;line-height:18px;color:${C.slate}">
${esc(site.brand)} by ${esc(site.person)}, ${esc(site.city)}, ${esc(site.country)}<br>
<a href="${site.url}" style="color:${C.slate}">${esc(site.url.replace(/^https?:\/\//, ''))}</a></td></tr>
</table></td></tr></table></body></html>`;
}

function row(label: string, value?: string) {
  if (!value) return '';
  return `<tr><td style="padding:9px 0;border-top:1px solid #E3E6EA;font-size:13px;color:${C.slate};width:38%;vertical-align:top">${esc(label)}</td>
<td style="padding:9px 0;border-top:1px solid #E3E6EA;font-size:14px;color:${C.ink};font-weight:600;vertical-align:top">${esc(value)}</td></tr>`;
}

export async function sendLeadEmails(lead: Lead) {
  const t = getTransport();
  const from = process.env.MAIL_FROM || `"${site.brand} website" <${process.env.SMTP_USER}>`;
  const to = process.env.CONTACT_TO || site.email;
  const kind = lead.formType === 'audit' ? 'Free growth audit request' : 'New enquiry';
  const a = lead.attribution || {};
  const source = [a.utm_source, a.utm_medium, a.utm_campaign].filter(Boolean).join(' / ') || a.referrer || 'Direct';
  const wa = lead.phone ? `https://wa.me/${lead.phone.replace(/[^\d]/g, '')}` : '';

  const notifyHtml = shell(
    `<p style="margin:0 0 6px;font-size:13px;color:${C.lapis};font-weight:700">${esc(kind)}</p>
<h1 style="margin:0 0 18px;font-size:22px;line-height:28px">${esc(lead.name)}${lead.company ? ` <span style="color:${C.slate};font-weight:400">from ${esc(lead.company)}</span>` : ''}</h1>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${row('Email', lead.email)}${row('Phone', lead.phone)}${row('Company website', lead.company)}${row('Industry', lead.industry)}
${row('Looking for', lead.need || (lead.goals || []).join(', '))}${row('Average deal size', lead.dealSize)}${row('Monthly marketing budget', lead.budget)}
${row('Came from', source)}${row('Landing page', a.landing)}${row('Form page', lead.page)}
</table>
<p style="margin:20px 0 8px;font-size:13px;color:${C.slate}">Message</p>
<div style="background:${C.bg};border-radius:12px;padding:14px 16px;font-size:15px;line-height:22px;white-space:pre-wrap">${esc(lead.message)}</div>
<p style="margin:22px 0 0">
<a href="mailto:${esc(lead.email)}?subject=${encodeURIComponent('Re: your enquiry to ' + site.brand)}" style="display:inline-block;background:${C.ink};color:#fff;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:999px;font-size:14px">Reply by email</a>
${wa ? `&nbsp;<a href="${wa}" style="display:inline-block;border:2px solid ${C.ink};color:${C.ink};text-decoration:none;font-weight:700;padding:10px 18px;border-radius:999px;font-size:14px">WhatsApp</a>` : ''}
</p>`,
    `${kind} from ${lead.name}`
  );

  const notifyText = [
    `${kind}`,
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    lead.phone && `Phone: ${lead.phone}`,
    lead.company && `Company: ${lead.company}`,
    lead.industry && `Industry: ${lead.industry}`,
    (lead.need || lead.goals?.length) && `Looking for: ${lead.need || lead.goals?.join(', ')}`,
    lead.dealSize && `Deal size: ${lead.dealSize}`,
    lead.budget && `Budget: ${lead.budget}`,
    `Source: ${source}`,
    '',
    lead.message,
  ]
    .filter((l): l is string => typeof l === 'string' && l !== '')
    .join('\n');

  await t.sendMail({
    from,
    to,
    replyTo: `"${lead.name.replace(/"/g, '')}" <${lead.email}>`,
    subject: `${kind}: ${lead.name}${lead.company ? ` (${lead.company})` : ''}`,
    text: notifyText,
    html: notifyHtml,
  });

  if (process.env.AUTO_REPLY === 'false') return;

  const first = esc(lead.name.split(' ')[0]);
  const isAudit = lead.formType === 'audit';
  const replyHtml = shell(
    `<h1 style="margin:0 0 14px;font-size:22px;line-height:28px">Thanks, ${first}. I’ve got your ${isAudit ? 'audit request' : 'message'}.</h1>
<p style="margin:0 0 14px;font-size:15px;line-height:23px">I read every enquiry myself. ${isAudit ? 'I’ll review your website and current setup, then send you a few notes and a time for a 30-minute call.' : 'I’ll reply with a few questions and a time for a 30-minute call.'} I usually reply within one working day (India Standard Time).</p>
<p style="margin:0 0 6px;font-size:15px;line-height:23px">To make the call more useful, it helps to have to hand:</p>
<ul style="margin:0 0 18px;padding-left:20px;font-size:15px;line-height:23px">
<li>Your average deal size and sales cycle</li><li>Where your best customers came from so far</li><li>Access to analytics or ad accounts, if you have them</li></ul>
${site.calendarUrl ? `<p style="margin:0 0 18px"><a href="${esc(site.calendarUrl)}" style="display:inline-block;background:${C.ink};color:#fff;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:999px;font-size:14px">Pick a time for our call</a></p>` : ''}
<p style="margin:0;font-size:15px;line-height:23px">Speak soon,<br><strong>${esc(site.person)}</strong><br><span style="color:${C.slate}">${esc(site.brand)}, ${esc(site.city)}</span><br>
<a href="https://wa.me/${site.whatsapp}" style="color:${C.lapis}">WhatsApp ${esc(site.phoneDisplay)}</a></p>`,
    'Thanks for getting in touch. Here’s what happens next.'
  );

  await t.sendMail({
    from,
    to: lead.email,
    replyTo: to,
    subject: isAudit ? 'Your free growth audit request' : `Thanks for contacting ${site.brand}`,
    text: `Thanks, ${lead.name.split(' ')[0]}. I've got your ${isAudit ? 'audit request' : 'message'} and usually reply within one working day (IST).\n\n${site.person}\n${site.brand}, ${site.city}\nWhatsApp: ${site.phoneDisplay}`,
    html: replyHtml,
  });
}
