// UI-only keyboard activation for the upstream filtering mode slider.
document.addEventListener('keydown', event => {
    const target = event.target;
    if (!(target instanceof HTMLElement) || !target.matches('.filteringModeSlider span[data-level]')) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    target.click();
});
