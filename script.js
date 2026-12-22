// generate random images for the title card
const lst_img_card = ["images/finalnebulastarbanner.webp", "images/finalnebulastar.webp", "images/finalicyplanet.webp", "images/finaltelephonebooth.webp", "images/finalminecraftgrassblocks.webp", "images/finalsodacans.webp", "images/finalcrystals.webp"];

document.addEventListener('DOMContentLoaded', function() {
    const title_card_img = document.getElementById('title-card');
    let rand_img = Math.floor(Math.random() * lst_img_card.length)
    title_card_img.style.backgroundImage = `url('${lst_img_card[rand_img]}')`
});

// generate 3 latest releases
const latest_container = document.getElementById("latest-container");
const latest_three = renders.slice(-3).reverse();

let render_cards_html = '';

for (const render of latest_three) {
    render_cards_html += `
        <div class="latest-card" style="background-image: url(${render.img});">
            <h2>${render.title}</h2>
            <p>"${render.desc}"</p>
            <div class="latest-tags">
                <p>#${render.engine}</p>
                <p>#${render.category}</p>
                <p>#${render.year}</p>
            </div>
        </div>
    `;
}

latest_container.innerHTML = render_cards_html;

// generate latest news
const latest_n_container = document.getElementById("latest-n");
const latest_n = news_posts.slice(-1)[0];

let render_news_html = '';

render_news_html += `
    <div class="news-img" style="background-image: url('${latest_n.img}');"></div>
    <h2 class="news-title">${latest_n.title}</h2>
    <h4 class="news-date">${latest_n.date}</h4>
    <p class="news-desc">${latest_n.desc}</p>
    `;

latest_n_container.innerHTML = render_news_html;