// Hamburger
const hamburgerIcon = document.querySelector('.nav__hamburger');
const navLinksBox = document.querySelector('.nav__links');
const body = document.querySelector('body');
const navLinks = document.querySelectorAll('.close-link-nav');

// NextOffer
const nextOfferBtn = document.querySelector('.next-offer-btn');
const nextOfferBox = document.querySelector('.next-offer');
const mainLinksToHide = document.querySelectorAll('.first-offer, .remove-desktop'); 
const backSecondOfferBtn = document.querySelector('.back-second-offer');

// Faq
const faqBox = document.querySelectorAll('.faq__box-container');

// CurrentYear
const year = document.querySelector('.footer__copyright-year');

const hamburgerMenu = () => {
    if (window.innerWidth < 1024) {
        navLinksBox.classList.toggle('show');
        body.classList.toggle('stop-scrolling');
    }
};

const nextOffer = () => {
    nextOfferBox.classList.add('show');
    nextOfferBox.classList.remove('hide');
    
    // Ukrywa "O nas", "Blog", "Kontakt" oraz "Firmy i instytucje"
    mainLinksToHide.forEach(el => {
        el.classList.add('hide');
        el.classList.remove('show');
    });
    
    nextOfferBtn.classList.add('hide');
    nextOfferBtn.classList.remove('show');
    
    backSecondOfferBtn.classList.add('show');
    backSecondOfferBtn.classList.remove('hide');
};

const backNextOffer = () => {
    nextOfferBox.classList.add('hide');
    nextOfferBox.classList.remove('show');
    
    // Przywraca główne linki nawigacji
    mainLinksToHide.forEach(el => {
        el.classList.add('show');
        el.classList.remove('hide');
    });
    
    nextOfferBtn.classList.add('show');
    nextOfferBtn.classList.remove('hide');
    
    backSecondOfferBtn.classList.add('hide');
    backSecondOfferBtn.classList.remove('show');
};

const slideDown = e => {
    const faqBoxContainer = e.target.closest('.faq__box');
    if (!faqBoxContainer) return;

    const faqText = faqBoxContainer.querySelector('.faq__box-text');
    const faqIcon = faqBoxContainer.querySelector('.faq__box-icon');

    faqText.classList.toggle('show');
    
    if (faqText.classList.contains('show')) {
        faqIcon.setAttribute('src', '/dist/img/minus.jpg');
    } else {
        faqIcon.setAttribute('src', '/dist/img/plus.jpg');
    }
};

const currentYear = () => {
    if (year) {
        year.textContent = new Date().getFullYear();
    }
};

currentYear();

const checkOpeningHours = () => {
    const stateEl = document.querySelector('.opening-hours__state');
    const timeEl = document.querySelector('.opening-hours__closing-time');
    const items = document.querySelectorAll('.opening-hours__item');
    
    // Zabezpieczenie, jeśli elementu nie ma na stronie
    if (!stateEl || !timeEl || !items.length) return;

    const now = new Date();
    const day = now.getDay(); // 0 = Niedziela, 1 = Poniedziałek...
    const hours = now.getHours();
    
    // Ustalenie godzin otwarcia dla bieżącego dnia
    const isSunday = day === 0;
    const openTime = isSunday ? 8 : 6;
    const closeTime = isSunday ? 20 : 22;
    
    // Dopasowanie indeksu JS (gdzie niedziela to 0) do struktury HTML (gdzie poniedziałek to 0)
    const domIndex = isSunday ? 6 : day - 1;
    
    // Pogrubienie dzisiejszego dnia
    items.forEach((item, index) => {
        if (index === domIndex) {
            item.classList.add('opening-hours__item--today');
        } else {
            item.classList.remove('opening-hours__item--today');
        }
    });
    
    // Sprawdzanie czy w tym momencie jest otwarte
    let isOpen = false;
    let statusTimeText = '';
    
    if (hours >= openTime && hours < closeTime) {
        isOpen = true;
        statusTimeText = `Zamknięcie: ${closeTime}:00`;
    } else if (hours < openTime) {
        const formattedOpen = openTime < 10 ? `0${openTime}:00` : `${openTime}:00`;
        statusTimeText = `Otwarcie: ${formattedOpen}`;
    } else {
        // Po zamknięciu (po 22:00 w tyg. lub po 20:00 w niedzielę)
        if (day === 6) {
            statusTimeText = 'Otwarcie: jutro 08:00';
        } else {
            statusTimeText = 'Otwarcie: jutro 06:00';
        }
    }
    
    // Aktualizacja interfejsu (zmiana klas i tekstów)
    if (isOpen) {
        stateEl.textContent = 'Otwarte';
        stateEl.classList.add('opening-hours__state--open');
        stateEl.classList.remove('opening-hours__state--close');
    } else {
        stateEl.textContent = 'Zamknięte';
        stateEl.classList.add('opening-hours__state--close');
        stateEl.classList.remove('opening-hours__state--open');
    }
    
    timeEl.textContent = statusTimeText;
};

// Uruchomienie funkcji
checkOpeningHours();

// Nasłuchiwanie zdarzeń
hamburgerIcon.addEventListener('click', hamburgerMenu);
navLinks.forEach(el => el.addEventListener('click', hamburgerMenu));
nextOfferBtn.addEventListener('click', nextOffer);
backSecondOfferBtn.addEventListener('click', backNextOffer);
faqBox.forEach(el => el.addEventListener('click', slideDown));