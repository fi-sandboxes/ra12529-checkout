// RAA-52 Story 20: guest checkout
'use strict';

function story20GuestCheckoutTotal(items) {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

module.exports = { story20GuestCheckoutTotal };
