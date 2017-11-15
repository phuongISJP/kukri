/**
 * Entry point (main) script all the common initialization (plugins, utilities etc).
 */
jQuery(function() {
	"use strict";

	var MateriaApp = function() {
		this.isMobile = null;	// constantly checked via matchMedia.
		// initial value, but these options will not work, if you've already saved state via theme settings panel.
		this.navHorizontal = false;
		this.fixedHeader = true;
		this.themeActive = "theme-zero";
		this.navFull = true;
		this.navOffCanvas = false;
		// common selectors
		this.mainContainer = $(".main-container");
		this.siteHead = $(".site-head");
		this.app = $(".app");
		this.navWrap = $(".nav-wrap");
		this.contentContainer = $(".content-container");
		this._init();
	};

	MateriaApp.prototype._init = function() {
		this._checkMobile();
		this.toggleSiteNav();
		this.initDefaultSettings();
		this.initPerfectScrollbars();
		this.toggleFloatingSidebar();
		this.initNavAccordion();
	};

	// default settings for app like fixedHeader, horizontal nav, active theme etc. 
	// with saved state.
	MateriaApp.prototype.initDefaultSettings = function() {
		var that = this;

		var SETTINGS_STATES = "_setting-states";
		var statesQuery = {
			get : function() {
				return JSON.parse(localStorage.getItem(SETTINGS_STATES));
			},
			put : function(states) {
				localStorage.setItem(SETTINGS_STATES, JSON.stringify(states));
			}
		};

		// initialize the states
		var sQuery = statesQuery.get() || {
			navHorizontal: that.navHorizontal,
			fixedHeader: that.fixedHeader,
			navFull: that.navFull,
			themeActive: that.themeActive
		};
		if(sQuery) {
			this.navHorizontal = sQuery.navHorizontal;
			this.fixedHeader = sQuery.fixedHeader;
			this.navFull = sQuery.navFull;
			this.themeActive = sQuery.themeActive;
		}

		// apply this theme initially.
		this.app.addClass(this.themeActive);

		// if we want nav full do this, else nothing.
		if(this.navFull) {
			var elems = ["body", ".main-container", ".nav-wrap", ".content-container"];
			elems.forEach(function(el) {
				$(el).addClass("nav-expand");
			});
		} 

		// if we want nav horizontal do this, else nothing
		if(this.navHorizontal) {
			this.mainContainer.addClass("nav-horizontal");
		}

		// if we want fixed header do this, else nothing
		if(this.fixedHeader) {
			this.siteHead.addClass("fixedHeader");
			this.contentContainer.addClass("fixedHeader");
		}

		// if nav is offcanvas is true (usually in mobile view)
		if(this.navOffCanvas) {
			this.navWrap.addClass("nav-offcanvas");
		}

	};

	MateriaApp.prototype._checkMobile = function() {
		// private function, instead use variable `isMobile`.
		var mm = window.matchMedia("(max-width: 767px)");
		this.isMobile = mm.matches ? true : false;
		var that = this;
		mm.addListener(function(m) {
			that.isMobile = (m.matches) ? true : false;
		});

	};

	//Site Nav trigger 
	MateriaApp.prototype.toggleSiteNav = function() {
		this.siteHead.find(".nav-trigger").on("click touchstart", function(e) {
			var elems = ["body", ".main-container", ".nav-wrap", ".content-container"];
			elems.forEach(function(el) {
				$(el).toggleClass("nav-expand");
				if(el == ".nav-wrap") {
					$(el).toggleClass("nav-offcanvas");
				}

			});

			e.preventDefault();
		});

	};

	// Init Perfect Scrollbars
	MateriaApp.prototype.initPerfectScrollbars = function() {
		var $el = $("[data-perfect-scrollbar]");
		
		$el.each(function(i, el){
			var $t = $(this);
			$t.perfectScrollbar({
				suppressScrollX: true
			});
			
			setInterval(function() {
				if($t[0].scrollHeight >= $t[0].clientHeight)
					$t.perfectScrollbar("update");
			}, 400);
		});
	};

	// toggle floating sidebar
	MateriaApp.prototype.toggleFloatingSidebar = function() {
		$(".site-head .floating-sidebar > a").on("click", function(e) {
			$(this).parent().toggleClass("open");
			e.preventDefault();
		});
	};

	// Site Nav Accordion
	MateriaApp.prototype.initNavAccordion = function() {
		var el = $(".site-nav .nav-list"),
			lists = el.find("ul").parent("li"), 	// target li which has sub ul
			a = lists.children("a"),
			aul = lists.find("ul a"),
			listsRest = el.children("li").not(lists),
			aRest = listsRest.children("a"),
			stopClick = 0,
			that = this;	

			
		a.on("click", function(e) { alert('yo');
			if(!that.navHorizontal) {
				if(e.timeStamp - stopClick > 300) {
					var self = $(this),
						parent = self.parent("li");
					// remove `open` class from all
					lists.not(parent).removeClass("open");
					parent.toggleClass("open");
					stopClick = e.timeStamp;
				}
				e.preventDefault();
			}
			e.stopPropagation();
			e.stopImmediatePropagation();
		});
		
		aul.on("touchend", function(e) {
			if(that.isMobile) {
				that.navWrap.toggleClass("nav-offcanvas");

			}
			e.stopPropagation();
			e.stopImmediatePropagation();
		})

		aRest.on("touchend", function() {
			if(that.isMobile) {
				that.navWrap.toggleClass("nav-offcanvas");
			}
		})

		// slide up nested nav when clicked on aRest
		aRest.on("click", function(e) {
			if(!that.navHorizontal) {
				var parent = aRest.parent("li");
				lists.not(parent).removeClass("open");
				
			}
			e.stopPropagation();
			e.stopImmediatePropagation();
		});

	};

	// expose to public
	var materia = window.MateriaApp = new MateriaApp();
});