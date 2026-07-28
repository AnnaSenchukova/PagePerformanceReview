const slider = document.querySelector('.process__list');
const slidesList = slider?.querySelectorAll('.process__item');
const dots = document.querySelectorAll('.process__dot');

if (slider && slidesList.length && dots.length) {
    const updateActiveDot = () => {
        const sliderCenter = slider.scrollLeft + slider.clientWidth / 2;
        let activeIndex = 0;
        let minDistance = Infinity;

        slidesList.forEach((slide, index) => {
            const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
            const distance = Math.abs(slideCenter - sliderCenter);
            if (distance < minDistance) {
                minDistance = distance;
                activeIndex = index;
            }
        });

        dots.forEach((dot, index) => {
            const isActive = index === activeIndex;
            dot.classList.toggle('process__dot--active', isActive);
            if (isActive) {
                dot.setAttribute('aria-current', 'true');
            } else {
                dot.removeAttribute('aria-current');
            }
        });
    };

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            slidesList[index].scrollIntoView({
                inline: 'center',
                block: 'nearest',
            });
        });
    });

    slider.addEventListener('scroll', updateActiveDot);

    // Пересинхронизация при пересечении брейкпоинта 744px
    const mobileBreakpoint = window.matchMedia('(max-width: 743.98px)');

    mobileBreakpoint.addEventListener('change', (event) => {
        if (event.matches) {
            slider.scrollLeft = 0;
        }
        updateActiveDot();
    });

    updateActiveDot();
}
