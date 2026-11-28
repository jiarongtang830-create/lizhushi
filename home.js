const carousel = document.querySelector('.home-carousel');
if(carousel){
  const projects = Array.from(document.querySelectorAll('.project'));
  const cards = Array.from(carousel.querySelectorAll('.home-card'));
  const counter = carousel.querySelector('output');
  let active = 0;
  const stage = carousel.querySelector('.home-cards');
  let drag;
  let ignoreClickUntil = 0;

  function wrap(index){
    return (index + projects.length) % projects.length;
  }

  function render(){
    cards.forEach((card, slot) => {
      const project = projects[wrap(active + slot - 3)];
      const title = project.querySelector('summary h3');
      card.href = project.querySelector('[data-frame]').href;
      card.querySelector('img').src = project.querySelector('summary img').src;
      card.querySelector('.home-caption').replaceChildren(...Array.from(title.children, label => label.cloneNode(true)));
    });
    counter.textContent = (active + 1) + ' / ' + projects.length;
  }

  function advance(step){
    active = wrap(active + step);
    render();
  }

  carousel.querySelectorAll('[data-turn]').forEach(button => {
    button.addEventListener('click', () => advance(Number(button.dataset.turn)));
  });
  carousel.addEventListener('keydown', event => {
    if(event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    advance(event.key === 'ArrowLeft' ? -1 : 1);
  });
  cards.forEach((card, slot) => {
    card.addEventListener('click', event => {
      if(performance.now() < ignoreClickUntil){
        event.preventDefault();
        return;
      }
      if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const viewer = document.querySelector('#viewer');
      if(typeof viewer.showModal !== 'function') return;
      event.preventDefault();
      projects[wrap(active + slot - 3)].querySelector('[data-frame]').click();
    });
  });
  stage.addEventListener('pointerdown', event => {
    if(!event.isPrimary || event.button !== 0) return;
    drag = {x:event.clientX, y:event.clientY};
  });
  stage.addEventListener('dragstart', event => event.preventDefault());
  stage.addEventListener('pointermove', event => {
    if(!drag) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if(Math.abs(dx) > Math.abs(dy)){
      stage.style.setProperty('--drag', Math.max(-45, Math.min(45, dx * .3)) + 'px');
    }
  });
  addEventListener('pointerup', event => {
    if(!drag) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if(Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)){
      ignoreClickUntil = performance.now() + 350;
      const step = Math.min(3, Math.max(1, Math.round(Math.abs(dx) / 115)));
      advance(dx < 0 ? step : -step);
    }
    drag = undefined;
    stage.style.removeProperty('--drag');
  });
  addEventListener('pointercancel', () => {
    drag = undefined;
    stage.style.removeProperty('--drag');
  });
  render();
  carousel.hidden = false;
}
