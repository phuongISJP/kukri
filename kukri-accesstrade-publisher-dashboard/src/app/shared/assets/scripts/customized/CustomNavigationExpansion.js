/**
 * Entry point (main) script all the common initialization (plugins, utilities etc).
 */

"use strict";
var CustomNavigationExpansion = (function() {
  function getNavigationExpansionStatus() {
    $('.keep-open').on(
        {
          "shown.bs.dropdown" : function() {
            this.closable = false;
          },
          "click" : function(event) {
            var target = $(event.target);
            var attribute = 'data-toggle';
            this.closable = target.attr(attribute)
                || target.parent().attr(attribute) || false;
          },
          "hide.bs.dropdown" : function() {
            return this.closable;
          }
        });
  }
  return getNavigationExpansionStatus;
})();
exports.CustomNavigationExpansion = CustomNavigationExpansion;