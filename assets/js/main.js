/*=============== CHANGE BACKGROUND HEADER ===============*/
const scrollHeader = () => {
   const header = document.getElementById('header')
   // Add the .scroll-header class if the bottom scroll of the viewport is greater than 50
   this.scrollY >= 50 ? header.classList.add('scroll-header')
      : header.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)

/*=============== SWIPER POPULAR ===============*/
var swiperPopular = new Swiper(".popular__container", {
   spaceBetween: 32,
   grabCursor: true,
   centeredSlides: true,
   slidesPerView: 'auto',
   loop: true,

   navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
   },
});

/*=============== VALUE ACCORDION ===============*/
const accordionItems = document.querySelectorAll('.value__accordion-item')

accordionItems.forEach((item) =>{
   const accordionHeader = item.querySelector('.value__accordion-header')

   accordionHeader.addEventListener('click', () =>{
       const openItem = document.querySelector('.accordion-open')

       toggleItem(item)

       if(openItem && openItem!== item){
         toggleItem(openItem)
       }
   })
})

const toggleItem = (item) =>{
   const accordionContent = item.querySelector('.value__accordion-content')

   if(item.classList.contains('accordion-open')){
      accordionContent.removeAttribute('style')
      item.classList.remove('accordion-open')
   }else{
   accordionContent.style.height = accordionContent.scrollHeight + 'px'
   item.classList.add('accordion-open')
   }
}
/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/

const sections = document.querySelectorAll('section[id]')

// Link the ID of each section (section id="home") to each link (a href="#home") 
// and activate the link with the class .active-link
const scrollActive = () => {
   // We get the position by scrolling down
   const scrollY = window.scrollY

   sections.forEach(section => {
      const id = section.id, // id of each section
            top = section.offsetTop - 50, // Distance from the top edge
            height = section.offsetHeight, // Element height
            link = document.querySelector('.nav__menu a[href*=' + id + ']') // id nav link

      if(!link) return

      link.classList.toggle('active-link', scrollY > top && scrollY <= top + height)
   })
}
window.addEventListener('scroll', scrollActive)

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () =>{
	const scrollUp = document.getElementById('scroll-up')
   // Add the .scroll-header class if the bottom scroll of the viewport is greater than 350
	this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
						     : scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*=============== DARK LIGHT THEME ===============*/
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'bx-sun'

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'bx bx-moon' : 'bx bx-sun'

// We validate if the user previously chose a topic
if (selectedTheme) {
  // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the dark
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  themeButton.classList[selectedIcon === 'bx bx-moon' ? 'add' : 'remove'](iconTheme)
}

// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', () => {
    // Add or remove the dark / icon theme
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)
    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})

/*=============== POPULAR MODAL ===============*/
const modalViews = document.querySelectorAll('.popular__modal'),
      modalBtns = document.querySelectorAll('.popular__button'),
      modalClose = document.querySelectorAll('.popular__modal-close')

let modal = function(modalClick){
    modalViews[0].classList.add('active-modal')
}

modalBtns.forEach((mb, i) =>{
    mb.addEventListener('click', () =>{
        // Get data from the card
        const card = mb.parentElement.parentElement
        const title = card.querySelector('.popular__title').textContent
        const price = card.querySelector('.popular__price').textContent
        const img = card.querySelector('.popular__img').src

        // Populate modal
        const modalImg = modalViews[0].querySelector('.popular__modal-img')
        const modalPrice = modalViews[0].querySelector('.popular__modal-price')
        const modalTitle = modalViews[0].querySelector('.popular__modal-title')

        modalImg.src = img
        modalPrice.textContent = price
        modalTitle.textContent = title

        modal(0)
    })
})

modalClose.forEach((mc) =>{
    mc.addEventListener('click', () =>{
        modalViews.forEach((mv) =>{
            mv.classList.remove('active-modal')
        })
    })
})

const modalCloseBtn = document.getElementById('modal-close-btn')
if(modalCloseBtn){
    modalCloseBtn.addEventListener('click', () =>{
        modalViews[0].classList.remove('active-modal')
    })
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target == modalViews[0]) {
        modalViews[0].classList.remove('active-modal')
    }
})

/*=============== BOOK NOW ALERT ===============*/
const bookNowBtn = document.querySelector('.modal__button')
if(bookNowBtn){
    bookNowBtn.addEventListener('click', () => {
        alert('Thank you for your interest! Our agent will contact you soon to confirm your booking.')
    })
}

/*=============== QR CODE MODAL ===============*/
const qrcodeImg = document.querySelector('.qrcode__img'),
      qrcodeModal = document.getElementById('qrcode-modal'),
      qrcodeModalClose = document.getElementById('qrcode-modal-close')

if(qrcodeImg){
    qrcodeImg.addEventListener('click', () => {
        qrcodeModal.classList.add('active-qrcode-modal')
    })
}

if(qrcodeModalClose){
    qrcodeModalClose.addEventListener('click', () => {
        qrcodeModal.classList.remove('active-qrcode-modal')
    })
}

// Close QR modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target == qrcodeModal) {
        qrcodeModal.classList.remove('active-qrcode-modal')
    }
})

/*=============== SCROLL REVEAL ANIMATION ===============*/
