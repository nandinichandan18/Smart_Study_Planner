const menu=document.querySelector('#mobile-menu');
const menuLinks=document.querySelector('.nav-links');
menu.addEventListener('click',()=>{
    menuLinks.style.display=menuLinks.style.display=='flex'?'none':'flex';
})