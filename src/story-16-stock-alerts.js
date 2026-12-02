// RAA-36 Story 16: stock alerts
'use strict';

function story16StockAlertsTotal(items) {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

module.exports = { story16StockAlertsTotal };
