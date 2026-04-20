/**
 * Utility Functions
 */

(function() {
	'use strict';

	// Scroll to element
	function scrollToElement(element, offset) {
		offset = offset || 0;
		if (!element) return;

		var target = element.offsetTop - offset;
		window.scrollTo({
			top: target,
			behavior: 'smooth'
		});
	}

	// Add event listener with polyfill support
	function addEventListener(element, event, callback) {
		if (!element) return;
		if (element.addEventListener) {
			element.addEventListener(event, callback);
		} else if (element.attachEvent) {
			element.attachEvent('on' + event, callback);
		}
	}

	// Remove event listener
	function removeEventListener(element, event, callback) {
		if (!element) return;
		if (element.removeEventListener) {
			element.removeEventListener(event, callback);
		} else if (element.detachEvent) {
			element.detachEvent('on' + event, callback);
		}
	}

	// DOM ready
	function ready(callback) {
		if (document.readyState !== 'loading') {
			callback();
		} else {
			document.addEventListener('DOMContentLoaded', callback);
		}
	}

	// Get elements
	function query(selector) {
		return document.querySelectorAll(selector);
	}

	function queryOne(selector) {
		return document.querySelector(selector);
	}

	// Expose utilities
	window.scrollToElement = scrollToElement;
	window.addEventListener = addEventListener;
	window.removeEventListener = removeEventListener;
	window.ready = ready;
	window.query = query;
	window.queryOne = queryOne;

})();
