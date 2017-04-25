/**
 * Entry point (main) script all the common initialization (plugins, utilities etc).
 */
jQuery(function() {
	"use strict";

	$('.keep-open').on({
	    "shown.bs.dropdown": function() { this.closable = false; },
	    "click":             function() { this.closable = true; },
	    "hide.bs.dropdown":  function() { return this.closable; }
	});
});