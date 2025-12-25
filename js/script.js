function toggleMenu() {
    const sidebar = document.querySelector(".sidebar");
    sidebar.style.display =
        sidebar.style.display === "block" ? "none" : "block";
}

// AUTO SLIDER – CONTAINER 1 
const winterSpecials = [
    "assets/images/winter-specials/hot-chocolate-with-marshmallows.png",
    "assets/images/winter-specials/cinnamon-latte.png",
    "assets/images/winter-specials/gingerbread-mocha.png",
    "assets/images/winter-specials/caramel-cappuccino.png",
    "assets/images/winter-specials/spiced-ginger-tea.png"
];

let autoIndex = 0;
const autoSlider = document.getElementById("autoSlider");

setInterval(() => {
    autoIndex = (autoIndex + 1) % winterSpecials.length;
    autoSlider.src = winterSpecials[autoIndex];
}, 3000);

// MANUAL SLIDER – CONTAINER 3 
const comboImages = [
    {
        img: "assets/images/winter-combos/hot-chocolate-and-chocolate-muffin.png",
        text: "Hot Chocolate + Muffin"
    },
    {
       img: "assets/images/winter-combos/cinnamon-latte-butter-croissant.png",
        text: "Latte + Croissant"
    },
    {
        img: "assets/images/winter-combos/ginger-tea-ginger-cookies.png",
        text: "Ginger Tea + Cookies"
    },
    {
        img: "assets/images/winter-combos/mocha-coffee-fudge-brownie.png",
        text: "Mocha + Brownie"
    }
];

let comboIndex = 0;

function updateCombo() {
    document.getElementById("comboImage").src = comboImages[comboIndex].img;
    document.getElementById("comboText").innerText = comboImages[comboIndex].text;
}

function nextCombo() {
    comboIndex = (comboIndex + 1) % comboImages.length;
    updateCombo();
}

function prevCombo() {
    comboIndex =
        (comboIndex - 1 + comboImages.length) % comboImages.length;
    updateCombo();
}

// Load first combo on page load 
updateCombo();