/**
 * Main JavaScript for GIS Portfolio
 */

(function() {
	'use strict';

	// Initialize when DOM is ready
	function init() {
		// Mobile menu toggle
		var menuToggle = document.querySelector('header nav a[href="#menu"]');
		var menu = document.getElementById('menu');

		if (menuToggle && menu) {
			menuToggle.addEventListener('click', function(e) {
				e.preventDefault();
				menu.classList.toggle('active');
			});

			// Close menu when clicking on a link
			var menuLinks = menu.querySelectorAll('a');
			menuLinks.forEach(function(link) {
				link.addEventListener('click', function() {
					menu.classList.remove('active');
				});
			});

			// Close menu when clicking outside
			document.addEventListener('click', function(e) {
				if (!menuToggle.contains(e.target) && !menu.contains(e.target)) {
					menu.classList.remove('active');
				}
			});
		}

		// Smooth scroll for anchor links
		document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
			anchor.addEventListener('click', function(e) {
				var href = this.getAttribute('href');
				if (href === '#' || href === '#menu') return;

				e.preventDefault();
				var target = document.querySelector(href);
				if (target) {
					target.scrollIntoView({
						behavior: 'smooth',
						block: 'start'
					});
				}
			});
		});

		// Form handling
		var forms = document.querySelectorAll('form');
		forms.forEach(function(form) {
			form.addEventListener('submit', function(e) {
				e.preventDefault();
				console.log('Form submitted');
				// Add your form handling logic here
				alert('Thank you for your message! We will get back to you soon.');
				form.reset();
			});
		});

		// Remove preload class
		document.body.classList.remove('is-preload');
	}

	// DOM Ready
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}

	// Handle window resize for responsive adjustments
	var resizeTimer;
	window.addEventListener('resize', function() {
		clearTimeout(resizeTimer);
		resizeTimer = setTimeout(function() {
			console.log('Window resized');
		}, 250);
	});

})();
