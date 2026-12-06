(function () {
	'use strict';
	function pad(n) {
		return n < 10 ? '0' + n : String(n);
	}
	function updateAll() {
		var nodes = document.querySelectorAll('[data-flx-deadline]');
		var now = Date.now();
		for (var i = 0; i < nodes.length; i++) {
			var el = nodes[i];
			var ms = Date.parse(el.getAttribute('data-flx-deadline') || '2026-12-31T23:59:59Z');
			var diff = ms - now;
			if (diff <= 0) {
				el.style.display = 'none';
				continue;
			}
			var s = Math.floor(diff / 1000);
			var d = Math.floor(s / 86400);
			s %= 86400;
			var h = Math.floor(s / 3600);
			s %= 3600;
			var m = Math.floor(s / 60);
			s %= 60;
			var timer = el.querySelector('.flx-cd-timer');
			if (timer) {
				timer.textContent = d + 'd ' + pad(h) + 'h ' + pad(m) + 'm ' + pad(s) + 's left';
			}
		}
	}
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', function () {
			updateAll();
			setInterval(updateAll, 1000);
		});
	} else {
		updateAll();
		setInterval(updateAll, 1000);
	}
})();
