function observeNavigation(callback) {
	const originalPushState = history.pushState;
	const originalReplaceState = history.replaceState;

	history.pushState = function (...args) {
		const result = originalPushState.apply(this, args);
		callback();
		return result;
	};

	history.replaceState = function (...args) {
		const result = originalReplaceState.apply(this, args);
		callback();
		return result;
	};

	window.addEventListener("popstate", callback);
}
