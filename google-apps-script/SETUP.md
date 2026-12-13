# Google Sheets order storage

This free setup sends each submitted BeautyHouse order directly to a Google Sheet. It does not use Formspree and never takes the customer away from the website.

## One-time setup

1. Create a Google Sheet for the orders. Its ID is the part of its URL between `/d/` and `/edit`.
2. In the sheet, open **Extensions > Apps Script**.
3. Replace the editor contents with `Code.gs` from this folder.
4. Replace `PASTE_YOUR_SPREADSHEET_ID_HERE` with the sheet ID. Optionally add an address to `NOTIFICATION_EMAIL` to receive one e-mail per order.
5. Click **Deploy > New deployment**. Select **Web app**.
6. Set **Execute as** to **Me** and **Who has access** to **Anyone**. Authorize the requested Google permissions, then deploy.
7. Copy the Web app URL ending in `/exec` and paste it into `ORDER_SHEET_ENDPOINT` in `src/data/config.js`.
8. Deploy the BeautyHouse website again and place a test order. A new row should appear in the `Orders` tab.

Do not use the test URL ending in `/dev`: it works only for the Google account that created the script. The public website needs the `/exec` URL.

## Notes

- The first order automatically creates the headers and `Orders` tab.
- If e-mail notifications are enabled, the notification includes the exact Google Sheet link and tab where the order was stored.
- The website submits to Apps Script in `no-cors` mode, which is required for a public Apps Script endpoint. The customer receives the confirmation once the browser has handed off the order; review the sheet after the first test order.
- Keep the Web app URL public, but do not publish your spreadsheet ID or share its editing link.
