const arrowLeft = document.querySelector('.arrow-left');
const arrowRight = document.querySelector('.arrow-right');
const images = document.querySelectorAll('.slider-images li');
const dots = document.querySelectorAll('.slider-dots li');

let currentImageIndex = 1;

arrowLeft.addEventListener('click', () => {
    if (currentImageIndex <= 1) {
        currentImageIndex = images.length - 1; // Reset to the last image if at the first image
    } else {
        currentImageIndex--;
    }
    const image = document.getElementById(`image${currentImageIndex}`);
    images.forEach(img => img.style.display = 'none');
    document.getElementById(`image${currentImageIndex}`).style.display = 'block';
    dots.forEach(dot => dot.classList.remove('active'));
    dots[currentImageIndex - 1].classList.add('active');

});

arrowRight.addEventListener('click', () => {
    if (currentImageIndex >= images.length - 1) {
        currentImageIndex = 1; // Reset to the first image if at the last image
    } else {
        currentImageIndex++;
    }
    const image = document.getElementById(`image${currentImageIndex}`);
    images.forEach(img => img.style.display = 'none');
    dots.forEach(dot => dot.classList.remove('active'));
    dots[currentImageIndex - 1].classList.add('active');
    document.getElementById(`image${currentImageIndex}`).style.display = 'block';
});

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentImageIndex = index + 1; // Update the current image index based on the clicked dot
        images.forEach(img => img.style.display = 'none');
        document.getElementById(`image${currentImageIndex}`).style.display = 'block';
        dots.forEach(dot => dot.classList.remove('active'));
        dot.classList.add('active');
    });
});