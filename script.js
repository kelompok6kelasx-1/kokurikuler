// Function to show or hide additional content
document.getElementById('show-warisan').addEventListener('click', function() {
    const content = document.getElementById('warisan-content');
    content.classList.toggle('hidden');
});

document.getElementById('show-kisah').addEventListener('click', function() {
    const content = document.getElementById('kisah-content');
    content.classList.toggle('hidden');
});

document.getElementById('show-teknologi').addEventListener('click', function() {
    const content = document.getElementById('teknologi-content');
    content.classList.toggle('hidden');
});
