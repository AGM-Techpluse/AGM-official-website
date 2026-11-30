const mobileSidebar = document.querySelector('#mobileSidebar');
const mobileMenuToggle = document.querySelector('#mobileMenuToggle');
const closedMenuBtn = document.querySelector('#closedMenuBtn');
const openMenuBtn = document.querySelector('#openMenuBtn');
const closeSidebar = document.querySelector('#closeSidebar');

function openSidebar(){
  mobileSidebar.classList.add('mobile-sidebar-active');
  closedMenuBtn.classList.add('menu-btn');
  openMenuBtn.classList.remove('menu-btn');
  document.body.classList.add('no-scroll');
}

function closeSidebarFn(){
  mobileSidebar.classList.remove('mobile-sidebar-active');
  closedMenuBtn.classList.remove('menu-btn');
  openMenuBtn.classList.add('menu-btn');
  document.body.classList.remove('no-scroll');
}

mobileMenuToggle.addEventListener('click', ()=>{
  if (!mobileSidebar.classList.contains('mobile-sidebar-active')){
    openSidebar();
  } else {
    closeSidebarFn();
  }
});

closeSidebar.addEventListener('click', ()=>{
  if (mobileSidebar.classList.contains('mobile-sidebar-active')){
    closeSidebarFn();
  }
});

// close when clicking outside (optional)
window.addEventListener('click', (e)=>{
  if (mobileSidebar.classList.contains('mobile-sidebar-active')){
    const isClickInside = mobileSidebar.contains(e.target) || mobileMenuToggle.contains(e.target);
    if (!isClickInside){
      closeSidebarFn();
    }
  }
});