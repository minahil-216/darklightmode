const toggleBtn = document.getElementById('togglebtn');
const body = document.body;

toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    body.classList.toggle('light-mode');

    // Change button icon based on mode
    if (body.classList.contains('dark-mode')) {
        toggleBtn.textContent = '🌙';
    } else {
        toggleBtn.textContent = '🌞';
    }
});
