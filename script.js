// generate random images for the title card
const lst_img_card = ["images/finalnebulastarbanner.webp", "images/finalnebulastar.webp"];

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