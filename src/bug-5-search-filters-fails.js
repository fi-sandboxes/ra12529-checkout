// RAA-40 Bug 5: search filters fails
'use strict';

function bug5SearchFiltersFailsTotal(items) {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

module.exports = { bug5SearchFiltersFailsTotal };
