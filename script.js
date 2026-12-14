
const menuButton=document.querySelector('.menu');
const navLinks=document.querySelector('.links');
if(menuButton&&navLinks){menuButton.addEventListener('click',()=>{navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',navLinks.classList.contains('open'));});}
