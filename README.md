# דף RSVP לבת מצווה

## הגדרה (5 דקות)
1. צרו Google Sheet חדש (פרטי, בלי שיתוף).
2. Extensions > Apps Script, הדביקו את התוכן של `apps-script.gs`.
3. Deploy > New deployment > סוג: Web app.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. העתיקו את כתובת ה-Web App והדביקו ב-`ENDPOINT` בתוך `index.html`.
5. החליפו ב-`index.html` את `[שם]`, `[תאריך]`, `[שעה]`.
6. העלו את `index.html` ל-repo והפעילו GitHub Pages (Settings > Pages).

## נתונים
הרישומים נכנסים לגיליון. להורדה כ-Excel: File > Download > .xlsx

## אבטחה
- הגיליון פרטי; הכתובת הציבורית יכולה רק להוסיף שורות, לא לקרוא.
- יש ולידציה בשרת, הגנה מפני הזרקת נוסחאות ושדה honeypot נגד בוטים.
