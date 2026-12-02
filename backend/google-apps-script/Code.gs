/**
 * Sai-Shivam — website enquiry endpoint (Google Apps Script).
 *
 * Stores every enquiry in a Google Sheet AND emails a notification.
 * Free, no server to maintain. Setup steps: backend/google-apps-script/README.md
 */

const CONFIG = {
  /** Where notification emails are sent. */
  NOTIFY_EMAIL: 'you@example.com',
  /** Sheet tab that receives enquiries (created automatically). */
  SHEET_NAME: 'Enquiries',
  /** Safety limit across all visitors. */
  MAX_PER_HOUR: 30,
}

const FIELDS = ['name', 'phone', 'email', 'location', 'service', 'projectType', 'budget', 'message']
const HEADERS = ['Received', 'Name', 'Phone', 'Email', 'Location', 'Service', 'Project type', 'Budget', 'Requirements', 'Page', 'Status']

function doGet() {
  return json({ ok: true, service: 'sai-shivam-enquiries' })
}

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}')

    // --- spam checks (silently accept so bots don't retry) ---
    if (data.website) return json({ ok: true })
    if (Number(data.elapsedMs || 0) < 2500) return json({ ok: true })

    const problems = validate(data)
    if (problems.length) return json({ ok: false, error: problems.join(' ') })

    const cache = CacheService.getScriptCache()
    const hourKey = 'count-' + new Date().toISOString().slice(0, 13)
    const count = Number(cache.get(hourKey) || 0)
    if (count >= CONFIG.MAX_PER_HOUR) return json({ ok: false, error: 'We are receiving many enquiries right now. Please call or WhatsApp us instead.' })
    cache.put(hourKey, String(count + 1), 3600)

    const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(data.phone) + '|' + String(data.message))
    const dupKey = 'dup-' + Utilities.base64EncodeWebSafe(digest)
    if (cache.get(dupKey)) return json({ ok: true, duplicate: true })
    cache.put(dupKey, '1', 600)

    // --- store ---
    const lock = LockService.getScriptLock()
    lock.waitLock(10000)
    try {
      const sheet = getSheet()
      sheet.appendRow([new Date()].concat(FIELDS.map(function (f) { return clean(data[f]) }), [clean(data.source), 'New']))
    } finally {
      lock.releaseLock()
    }

    // --- notify ---
    const lines = FIELDS.map(function (f) { return pad(f) + ': ' + String(data[f] || '—') })
    const options = {
      to: CONFIG.NOTIFY_EMAIL,
      subject: 'New website enquiry — ' + String(data.service || 'General') + ' — ' + String(data.name),
      body: 'A new enquiry was submitted on the Sai-Shivam website.\n\n' + lines.join('\n') + '\n\nPage: ' + String(data.source || ''),
    }
    if (isEmail(data.email)) options.replyTo = String(data.email)
    MailApp.sendEmail(options)

    return json({ ok: true })
  } catch (err) {
    console.error(err)
    return json({ ok: false, error: 'Something went wrong. Please try again or contact us directly.' })
  }
}

function validate(d) {
  const out = []
  if (!d.name || String(d.name).trim().length < 2) out.push('Name is required.')
  if (!d.phone || !/^\+?[\d\s-]{8,18}$/.test(String(d.phone).trim())) out.push('A valid phone number is required.')
  if (d.email && !isEmail(d.email)) out.push('Email address is invalid.')
  if (!d.location) out.push('Project location is required.')
  if (!d.service) out.push('Service is required.')
  if (!d.projectType) out.push('Project type is required.')
  const msg = String(d.message || '').trim()
  if (msg.length < 15 || msg.length > 2000) out.push('Please describe your requirements (15–2000 characters).')
  return out
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME)
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME)
    sheet.appendRow(HEADERS)
    sheet.setFrozenRows(1)
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold')
  }
  return sheet
}

/** Trim, cap length and neutralise spreadsheet formulas. */
function clean(v) {
  let s = String(v == null ? '' : v).trim().slice(0, 2000)
  if (/^[=+\-@]/.test(s)) s = "'" + s
  return s
}

function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim())
}

function pad(s) {
  return (s + '            ').slice(0, 12)
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
