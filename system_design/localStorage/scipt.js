const HandleOnToggle = (e) => {
    e.preventDefault();
    const body = document.querySelector('body');

    if (body.classList.contains('dark')) {
        body.classList.remove('dark');
        body.classList.add('light');
        localStorage.setItem('mode', 'light');
    } else {
        body.classList.remove('light');
        body.classList.add('dark');
        localStorage.setItem('mode', 'dark');
    }
};

// On page load, set mode from localStorage
window.onload = () => {
    const mode = localStorage.getItem('mode') || 'light';
    document.body.classList.add(mode);
};


//