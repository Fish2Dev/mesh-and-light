// generate random images for the title card
const lst_img_card = ["images/finalnebulastarbanner.webp", "images/finalnebulastar.webp"];

document.addEventListener('DOMContentLoaded', function() {
    const title_card_img = document.getElementById('title-card');
    let rand_img = Math.floor(Math.random() * lst_img_card.length)
    title_card_img.style.backgroundImage = `url('${lst_img_card[rand_img]}')`
});