// RAA-35 Story 15: refund flow
'use strict';

function story15RefundFlowTotal(items) {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

module.exports = { story15RefundFlowTotal };
