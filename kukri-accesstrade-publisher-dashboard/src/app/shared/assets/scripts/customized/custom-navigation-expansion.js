/**
 * Entry point (main) script all the common initialization (plugins, utilities etc).
 */

"use strict";
var CustomNavigationExpansion = function () {
    $('.keep-open').on(
        {
            "shown.bs.dropdown": function () {
                this.closable = false;
            },
            "click": function (event) {
                var target = $(event.target);
                if (shouldPreventClosing(target)) {
                    this.closable = false;
                    return;
                }
                var attribute = 'data-toggle';
                this.closable = target.attr(attribute)
                    || target.parent().attr(attribute) || false;
            },
            "hide.bs.dropdown": function () {
                return this.closable;
            }
        });

    function shouldPreventClosing(target) {
        return target?.context?.className === 'loader-layout' || target?.context?.className === 'tooltip-inner';
    }
};

exports.CustomNavigationExpansion = CustomNavigationExpansion;
