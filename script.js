const mainText = document.getElementById('mainText');
const mainImage = document.getElementById('mainImage');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

let noCounter = 0;

const noResponses = [
    { text: "Please please say yes 🥺", img: "default.gif" },
    { text: "Think again 😭", img: "img1.gif" },
    { text: "Last chance baby 💔", img: "img2.gif" }
];

function fadeIn(element) {
    element.classList.remove('fade-in');
    setTimeout(() => {
        element.classList.add('fade-in');
    }, 10);
}

function moveNoButton() {
    const buttonRect = noBtn.getBoundingClientRect();
    const maxX = window.innerWidth - buttonRect.width;
    const maxY = window.innerHeight - buttonRect.height;
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

noBtn.addEventListener('click', () => {
    if (noCounter < 3) {
        mainText.textContent = noResponses[noCounter].text;
        mainImage.src = noResponses[noCounter].img;
        fadeIn(mainText);
        fadeIn(mainImage);
        noCounter++;
        if (noCounter === 3) {
            noBtn.classList.add('escape');
            noBtn.style.position = 'absolute';
            moveNoButton();
            noBtn.addEventListener('pointerenter', moveNoButton);
        }
    }
});

yesBtn.addEventListener('click', () => {
    mainText.textContent = "Thank you so much for accepting my love ❤️";
    mainImage.src = "happy.gif";
    fadeIn(mainText);
    fadeIn(mainImage);
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
});