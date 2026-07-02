const shareBtn = document.querySelector('.share__btn');
const shareItems = document.querySelector('.share__items');


shareBtn.addEventListener('click', () => {
  shareItems.classList.toggle('active');
});