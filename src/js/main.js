// Hamburger
const hamburgerIcon = document.querySelector('.nav__hamburger')
const navLinksBox = document.querySelector('.nav__links')
const body = document.querySelector('body')
const navLinks = document.querySelectorAll('.close-link-nav')
// NextOffer
const nextOfferBtn = document.querySelector('.next-offer-btn')
const nextOfferBox = document.querySelector('.next-offer')
const firstOffer = document.querySelectorAll('.first-offer')
const backSecondOfferBtn = document.querySelector('.back-second-offer')
// Faq
const faqBox = document.querySelectorAll('.faq__box-container')
// CurrentYear
const year = document.querySelector('.footer__copyright-year')

const hamburgerMenu = () => {
	if (window.innerWidth < 1024) {
		navLinksBox.classList.toggle('show')
		body.classList.toggle('stop-scrolling')
	}
}

const nextOffer = () => {
	nextOfferBox.classList.add('show')
	firstOffer.forEach(el => el.classList.add('hide'))
	nextOfferBtn.classList.add('hide')
	backSecondOfferBtn.classList.add('show')

	if (nextOfferBox.classList.contains('hide')) {
		nextOfferBox.classList.remove('hide')
		firstOffer.forEach(el => el.classList.remove('show'))
		nextOfferBtn.classList.remove('show')
		backSecondOfferBtn.classList.remove('hide')
	}
}

const backNextOffer = () => {
	nextOfferBox.classList.add('hide')
	firstOffer.forEach(el => el.classList.add('show'))
	nextOfferBtn.classList.add('show')
	backSecondOfferBtn.classList.add('hide')

	if (nextOfferBox.classList.contains('show')) {
		nextOfferBox.classList.remove('show')
		firstOffer.forEach(el => el.classList.remove('hide'))
		nextOfferBtn.classList.remove('hide')
		backSecondOfferBtn.classList.remove('show')
	}
}

const slideDown = e => {
	const faq__box = e.target.closest('.faq__box')
	const faq__boxText = faq__box.querySelector('.faq__box-text')
	const faq__boxIcon = faq__box.querySelector('.faq__box-icon')

	faq__boxText.classList.toggle('show')
	faq__boxIcon.setAttribute('src', 'dist/img/minus.jpg')

	if (!faq__boxText.classList.contains('show')) {
		faq__boxIcon.setAttribute('src', 'dist/img/plus.jpg')
	}
}

const currentYear = () => {
	year.textContent = new Date().getFullYear()
}

currentYear()




hamburgerIcon.addEventListener('click', hamburgerMenu)
navLinks.forEach(el => el.addEventListener('click', hamburgerMenu))
nextOfferBtn.addEventListener('click', nextOffer)
backSecondOfferBtn.addEventListener('click', backNextOffer)
faqBox.forEach(el => el.addEventListener('click', slideDown))

