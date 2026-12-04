// RAA-60 Bug 8: email receipts fails
'use strict';

function bug8EmailReceiptsFailsTotal(items) {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

module.exports = { bug8EmailReceiptsFailsTotal };
