const SPREADSHEET_ID = '1AbCdEfGhIjKlMnOpQrStUvWxYz123456';
const SHEET_NAME = 'Orders';
const NOTIFICATION_EMAIL = ''; // Optional: e-mail address to notify for each new order.

const HEADERS = [
  'Received at', 'Customer name', 'Phone', 'Product code', 'Product',
  'Quantity', 'Total', 'City', 'Address', 'Notes', 'Order details',
];

function doPost(event) {
  const values = event.parameter || {};
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }

  const row = [
    new Date(), values.name || '', values.phone || '', values.productCode || '',
    values.product || '', values.quantity || '', values.total || '', values.city || '',
    values.address || '', values.notes || '', values.message || '',
  ];
  sheet.appendRow(row);

  if (NOTIFICATION_EMAIL) {
    MailApp.sendEmail({
      to: NOTIFICATION_EMAIL,
      subject: `New BeautyHouse order — ${values.productCode || 'product'}`,
      body: `${values.message || `New order from ${values.name || 'a customer'}.`}\n\nStored in: ${spreadsheet.getUrl()}\nTab: ${sheet.getName()}`,
    });
  }

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
