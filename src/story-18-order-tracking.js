// RAA-38 Story 18: order tracking
'use strict';

function story18OrderTrackingTotal(items) {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

module.exports = { story18OrderTrackingTotal };
