// RAA-59 Story 24: gift cards
'use strict';

function story24GiftCardsTotal(items) {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

module.exports = { story24GiftCardsTotal };
