const modal = document.querySelector('#modal');
const openButton = document.querySelector('.webinar__controls');
const video = modal.querySelector('#video__screen');
const playButton = modal.querySelector('.video__control');

const resetVideoState = () => {
    video.pause();
    video.currentTime = 0;
    video.removeAttribute('controls');
    playButton.classList.remove('is-hidden');
};

const openModal = () => {
    modal.classList.add('is-open');
    document.body.classList.add('no-scroll');
    modal.querySelector('.modal__close').focus();
};

const closeModal = () => {
    modal.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    resetVideoState();
    openButton.focus();
};

const startVideo = () => {
    playButton.classList.add('is-hidden');
    video.setAttribute('controls', '');
    video.play();
};

openButton.addEventListener('click', openModal);
playButton.addEventListener('click', startVideo);

modal.addEventListener('click', (event) => {
    if (event.target.closest('[data-close]')) {
        closeModal();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
    }
});

video.addEventListener('ended', resetVideoState);
