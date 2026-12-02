// RAA-39 Bug 6: cart totals fails
'use strict';

function bug6CartTotalsFailsTotal(items) {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

module.exports = { bug6CartTotalsFailsTotal };
