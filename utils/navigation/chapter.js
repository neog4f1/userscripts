function addArrows(prevSelector, nextSelector) {
	document.addEventListener('keydown', function(e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;

		const target = e.target;
		if (
			target instanceof HTMLInputElement ||
			target instanceof HTMLTextAreaElement ||
			target.isContentEditable
		) return;

		if (e.code == 'ArrowLeft') document.querySelector(prevSelector)?.click();
		else if (e.code == 'ArrowRight') document.querySelector(nextSelector)?.click();
	})
}
