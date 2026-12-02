// RAA-49 Story 14: tax report
'use strict';

function story14TaxReportTotal(items) {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

module.exports = { story14TaxReportTotal };
