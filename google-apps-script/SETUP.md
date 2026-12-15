# Connecting the invitation to Google Sheets and Microsoft Clarity

You only need to paste **two values** into `junaid-jumana-nikah/index.html`.
Open it in Notepad and search for `NK_CONFIG`. You'll see:

```
window.NK_CONFIG={
  SHEET_URL:"",   /* Google Apps Script web app link, ends with /exec */
  CLARITY_ID:""   /* Microsoft Clarity project ID, e.g. "abcd1234ef" */
};
```

Put each value between the quotes, save, and upload `index.html` again.
Either one can be left empty: the site still works.

---

## 1. Google Sheet (duas + open/click counts)

1. Go to https://sheets.new and name the sheet, e.g. "Junaid & Jumana – Nikah".
2. Menu **Extensions → Apps Script**.
3. Delete everything in `Code.gs`, then paste in the whole contents of
   `google-apps-script/Code.gs` from this folder. Click **Save**.
4. At the top, choose the function **setup** and click **Run**.
   Google asks you to allow access: choose your account →
   *Advanced* → *Go to (project name)* → **Allow**.
   This creates three tabs: **Summary**, **Duas** and **Events**.
5. Click **Deploy → New deployment** → gear icon → **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   Click **Deploy** and copy the **Web app URL** (it ends with `/exec`).
6. Paste that link into `SHEET_URL` in `index.html`.

If you later change `Code.gs`, use **Deploy → Manage deployments → Edit →
Version: New version**, so the same link keeps working.

### What you'll see in the sheet

**Summary** tab:

| What | Total (every time) | Unique people (by device) | Unique IP addresses |
|---|---|---|---|
| Page opened | | | |
| Seal tapped (invitation opened) | | | |
| Bissolve logo clicked | | | |
| Bisserv logo clicked | | | |
| Duas sent | | | |

- **Total** counts every visit. Reloading the page in the same visit isn't
  counted again.
- **Unique people** is the duplicate-free count. Each phone or browser gets a
  private ID the first time it opens the link. Opening it again, even days
  later, isn't counted twice.
- **Unique IP addresses** counts internet connections. This is a rough cross-check:
  family on the same home Wi-Fi shows up as one, and one phone on mobile data
  can show several IPs.

**Duas** tab: time, name, dua, visitor ID, IP.
**Events** tab: one row for every open, seal tap and logo click, with device,
browser, where they came from (e.g. WhatsApp), language and time zone.

## 2. Microsoft Clarity (heatmaps + session recordings)

1. Go to https://clarity.microsoft.com, sign in, and click **New project**.
   Use your site's web address.
2. Open **Settings → Overview** (or **Setup**) and copy the **Project ID**
   (about 10 letters and numbers).
3. Paste it into `CLARITY_ID` in `index.html`.

In Clarity you'll see these custom events (use **Filters → Custom events**):
`page_view`, `invitation_open`, `logo_click_bissolve`, `logo_click_bisserv`,
`dua_sent`.

## Check it works

After uploading, open the link on your phone, tap the seal, click a logo and
send a test dua. Within a few seconds new rows should appear in the **Events** and
**Duas** tabs. Delete your test rows afterwards. The Summary updates on its own.
Clarity data takes about 30 minutes to 2 hours to show up.

## Privacy note

The page looks up each visitor's IP address with the free service
api.ipify.org and stores it in your sheet. Microsoft Clarity records visitor
sessions. Keep the sheet private.
