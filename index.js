console.log('dari javascript');

const hiddenBar = document.getElementById('hidden-bar');
const burgerButton = document.getElementById('burger-button');

let showBar = false;

burgerButton?.addEventListener('click', () => {
  if (!showBar && hiddenBar) {
    hiddenBar.style.opacity = '1';
    burgerButton.innerHTML = '<h1>X</h1>';
    showBar = true;
  } else {
    if (hiddenBar) {
      hiddenBar.style.opacity = '0';
      burgerButton.innerHTML = `<img
        src='./assets/svg/burger.svg'
        alt='navigation-sidebar'
        class='w-6 h-6'
      />`;
      showBar = false;
    }
  }
});
