/**
 * Junaid & Jumana Zahra - Nikah invitation: Google Sheet backend.
 *
 * Receives from the website:
 *   - duas from the "Leave a Dua" form        -> sheet "Duas"
 *   - tracking events (page opened, seal       -> sheet "Events"
 *     opened, Bissolve / Bisserv logo clicks)
 * and keeps a "Summary" sheet with total and unique counts.
 *
 * Setup: see SETUP.md next to this file.
 */

var EVENTS = {
  page_view: 'Page opened',
  invitation_open: 'Seal tapped (invitation opened)',
  logo_click: 'Logo clicked',
  dua_sent: 'Dua sent'
};

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (!EVENTS[d.event]) return out_('ignored');

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    ensureSheets_(ss);
    var now = new Date();
    var vid = clip_(d.vid, 64);
    var ip = clip_(d.ip, 64);

    ss.getSheetByName('Events').appendRow([
      now, d.event, clip_(d.detail, 40), vid, ip,
      clip_(d.device, 20), clip_(d.ua, 300), clip_(d.ref, 300),
      clip_(d.lang, 20), clip_(d.screen, 20), clip_(d.tz, 60)
    ]);

    if (d.event === 'dua_sent') {
      var name = clip_(d.name, 60), msg = clip_(d.message, 400);
      if (name && msg) {
        ss.getSheetByName('Duas').appendRow([now, name, msg, vid, ip]);
      }
    }
    return out_('ok');
  } catch (err) {
    return out_('error');
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function doGet() {
  return out_('Nikah invitation tracker is running.');
}

/** Run this once from the editor (Run > setup) to create the sheets. */
function setup() {
  ensureSheets_(SpreadsheetApp.getActiveSpreadsheet());
}

function ensureSheets_(ss) {
  header_(ss, 'Duas', ['Time', 'Name', 'Dua / wish', 'Visitor ID', 'IP address']);
  header_(ss, 'Events', ['Time', 'Event', 'Detail', 'Visitor ID', 'IP address',
    'Device', 'Browser', 'Came from', 'Language', 'Screen', 'Time zone']);

  if (ss.getSheetByName('Summary')) return;
  var s = ss.insertSheet('Summary', 0);
  var rows = [
    ['What', 'Total (every time)', 'Unique people (by device)', 'Unique IP addresses'],
    row_('Page opened', 'page_view', ''),
    row_('Seal tapped (invitation opened)', 'invitation_open', ''),
    row_('Bissolve logo clicked', 'logo_click', 'bissolve'),
    row_('Bisserv logo clicked', 'logo_click', 'bisserv'),
    row_('Duas sent', 'dua_sent', '')
  ];
  s.getRange(1, 1, rows.length, 4).setValues(rows);
  s.getRange('A1:D1').setFontWeight('bold').setBackground('#efe4e2');
  s.setColumnWidth(1, 260);
  s.setColumnWidths(2, 3, 190);
  s.getRange('A8').setValue('Unique people = one count per phone/browser, even if they open the link many times. ' +
    'Unique IP addresses = one count per internet connection (people on the same Wi-Fi count as one).');
  s.getRange('A8:D8').merge().setWrap(true).setFontStyle('italic');
  s.setFrozenRows(1);
}

function row_(label, ev, detail) {
  var cond = 'Events!B2:B="' + ev + '"' + (detail ? ',Events!C2:C="' + detail + '"' : '');
  return [
    label,
    '=COUNTIFS(Events!B2:B,"' + ev + '"' + (detail ? ',Events!C2:C,"' + detail + '"' : '') + ')',
    '=IFERROR(COUNTA(UNIQUE(FILTER(Events!D2:D,' + cond + ',Events!D2:D<>""))),0)',
    '=IFERROR(COUNTA(UNIQUE(FILTER(Events!E2:E,' + cond + ',Events!E2:E<>""))),0)'
  ];
}

function header_(ss, name, cols) {
  var s = ss.getSheetByName(name);
  if (s) return s;
  s = ss.insertSheet(name);
  s.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold').setBackground('#efe4e2');
  s.setFrozenRows(1);
  return s;
}

/** Trim, limit length, and stop text being read as a spreadsheet formula. */
function clip_(v, max) {
  v = String(v == null ? '' : v).trim().slice(0, max);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function out_(text) {
  return ContentService.createTextOutput(text).setMimeType(ContentService.MimeType.TEXT);
}
