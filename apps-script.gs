// Google Apps Script – מדביקים ב-Extensions > Apps Script מתוך Google Sheet פרטי.
// הגיליון נשאר פרטי; רק הסקריפט (שרץ בשמכם) כותב אליו.

const SHEET_NAME = 'RSVP';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const name = String(data.name || '').trim().slice(0, 80);
    const status = data.status === 'no' ? 'לא מגיעים' : 'מגיעים';
    const count = status === 'מגיעים' ? parseInt(data.count, 10) : 0;
    const notes = String(data.notes || '').trim().slice(0, 300);

    if (name.length < 2 || (status === 'מגיעים' && !(count >= 1 && count <= 10))) {
      return json({ ok: false, error: 'invalid' });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(['זמן', 'שם', 'תשובה', 'משתתפים', 'הערות']);

    // מניעת הזרקת נוסחאות (=, +, -, @) לגיליון
    const safeName = /^[=+\-@]/.test(name) ? "'" + name : name;
    const safeNotes = /^[=+\-@]/.test(notes) ? "'" + notes : notes;
    sheet.appendRow([new Date(), safeName, status, count, safeNotes]);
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
