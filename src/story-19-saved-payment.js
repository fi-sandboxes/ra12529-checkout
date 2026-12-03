// RAA-51 Story 19: saved payment
'use strict';

function story19SavedPaymentTotal(items) {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

module.exports = { story19SavedPaymentTotal };
