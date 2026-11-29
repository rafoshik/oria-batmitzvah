// Google Apps Script – מדביקים ב-Extensions > Apps Script מתוך Google Sheet פרטי.
// הגיליון נשאר פרטי; רק הסקריפט (שרץ בשמכם) כותב אליו.

const SHEET_NAME = 'RSVP';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const name = String(data.name || '').trim().slice(0, 80);
    const count = parseInt(data.count, 10);

    if (name.length < 2 || !(count >= 1 && count <= 10)) {
      return json({ ok: false, error: 'invalid' });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(['זמן', 'שם', 'משתתפים']);

    // מניעת הזרקת נוסחאות (=, +, -, @) לגיליון
    const safeName = /^[=+\-@]/.test(name) ? "'" + name : name;
    sheet.appendRow([new Date(), safeName, count]);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: 'server' });
  } finally {
    lock.releaseLock();
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
