# Enquiry backend — Google Sheets + email (free)

This Apps Script receives enquiries from the website form, **saves each one as a row in a Google Sheet** and **emails you a notification**. No server or paid plan needed.

## Set up (about 10 minutes)

1. Create a new Google Sheet (e.g. "Sai-Shivam enquiries") using the Google account that should own the data.
2. In the sheet: **Extensions → Apps Script**.
3. Replace the contents of `Code.gs` with [`Code.gs`](./Code.gs) from this folder.
4. Change `NOTIFY_EMAIL` at the top to the address that should receive enquiries. Save.
5. **Deploy → New deployment → Select type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Authorise the permissions it asks for (Sheets + send email).
7. Copy the **Web app URL** (ends in `/exec`).
8. In GitHub: **Settings → Secrets and variables → Actions → Variables → New repository variable**
   - Name: `VITE_ENQUIRY_ENDPOINT`
   - Value: the Web app URL
9. Re-run the deploy workflow (or push any commit). The form is now live.

Test: submit the form on the site — a row should appear in the **Enquiries** tab and an email should arrive.

## What it does

- Validates fields again on the server.
- Ignores obvious bots (honeypot field, submissions completed in under 2.5 s).
- Drops duplicate submissions (same phone + message within 10 minutes).
- Caps total submissions per hour (`MAX_PER_HOUR`).
- Neutralises values that could be interpreted as spreadsheet formulas.

## Updating the script later

After editing, use **Deploy → Manage deployments → Edit → Version: New version → Deploy** so the same URL keeps working.
