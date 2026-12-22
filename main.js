// Tap the balloon and Bo says something. Add or change his lines here.
const lines = ['hi friend!', 'let’s explore!', 'can you help me?', 'it’s ok to rest'];

const bo = document.getElementById('bo');
const says = document.getElementById('says');
let next = 0;

bo.addEventListener('click', () => {
  says.textContent = lines[next++ % lines.length];
  says.hidden = false;
  for (const [el, name] of [[says, 'pop'], [bo.firstElementChild, 'hop']]) {
    el.classList.remove(name);
    void el.getBoundingClientRect(); // restart the animation
    el.classList.add(name);
  }
});
