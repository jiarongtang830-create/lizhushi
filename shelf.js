const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.chapter').forEach(chapter => {
  const rail = chapter.querySelector('.projects');
  const controls = Array.from(chapter.querySelectorAll('[data-slide]'));
  function sync(){
    controls[0].disabled = rail.scrollLeft < 2;
    controls[1].disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  }
  controls.forEach(button => {
    button.addEventListener('click', () => {
      const card = rail.querySelector('.project');
      const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
      rail.scrollBy({left:Number(button.dataset.slide) * (card.offsetWidth + gap),behavior:reducedMotion.matches ? 'auto' : 'smooth'});
    });
  });
  rail.addEventListener('scroll', sync, {passive:true});
  addEventListener('resize', sync);
  sync();
});
