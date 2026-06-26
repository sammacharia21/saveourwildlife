document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('wildlife-video');
    const button = document.getElementById('video-btn');

    // Simple control functionality: Play if paused, hide if already playing
    button.addEventListener('click', () => {
        if (video.paused) {
            video.style.display = 'block';
            video.play();
            button.textContent = 'Hide Video';
        } else {
            video.pause();
            video.style.display = 'none';
            button.textContent = 'Play Video';
        }
    });

    // Sync button text if the user interacts directly with the default video controls
    video.addEventListener('play', () => {
        video.style.display = 'block';
        button.textContent = 'Hide Video';
    });

    video.addEventListener('pause', () => {
        button.textContent = 'Play Video';
    });
});