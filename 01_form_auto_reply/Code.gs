/**
 * Form to Sheet & Auto Email Automation
 * Author: Md Sadik Hasan | AutoNest
 * GitHub: github.com/sadik083
 * (c) 2026 AutoNest. All rights reserved.
 */

const N8N_WEBHOOK_URL = 'YOUR_N8N_WEBHOOK_URL_HERE';

function pickField(named, keywords) {
  const keys = Object.keys(named || {});
  for (const kw of keywords) {
    const found = keys.find(k => k.toLowerCase().includes(kw.toLowerCase()));
    if (found && named[found] && named[found][0]) {
      return String(named[found][0]).trim();
    }
  }
  return '';
}

function onFormSubmit(e) {
  const values = (e && e.values) ? e.values : [];
  const named = (e && e.namedValues) ? e.namedValues : {};

  let emailAddress = pickField(named, ['email address']);
  let name = pickField(named, ['name']);
  let email = pickField(named, ['email']);
  let phone = pickField(named, ['phone', 'mobile', 'number']);
  let timestamp = values[0] || new Date().toISOString();

  // Google Form response fallback (যদি namedValues/values ফাঁকা থাকে)
  if (e && e.response && typeof e.response.getItemResponses === 'function') {
    timestamp = e.response.getTimestamp ? e.response.getTimestamp().toISOString() : timestamp;
    emailAddress = emailAddress || (e.response.getRespondentEmail ? e.response.getRespondentEmail() : '');
    const items = e.response.getItemResponses();
    for (const item of items) {
      const title = (item.getItem().getTitle() || '').toLowerCase();
      const val = String(item.getResponse() || '').trim();
      if (!name && title.includes('name')) name = val;
      if (!email && title.includes('email')) email = val;
      if (!phone && (title.includes('phone') || title.includes('mobile') || title.includes('number'))) phone = val;
    }
  }

  email = email || emailAddress || values[3] || values[1] || '';
  emailAddress = emailAddress || email;
  name = name || values[2] || '';
  phone = phone || values[4] || '';

  const payload = { timestamp, emailAddress, name, email, phone };

  UrlFetchApp.fetch(N8N_WEBHOOK_URL, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });
}