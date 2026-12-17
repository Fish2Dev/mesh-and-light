const gal_container = document.getElementById('gallery-container');

let render_gallery = "";

let cards_loaded = 0;

let next_batch = [];
let batch_start = 0;
let batch_end = 0;

render_cards();

function render_cards() {
    document.getElementById('load-more')?.remove();
    batch_end = renders.length - cards_loaded;
    batch_start = Math.max(0, batch_end - 9);
    next_batch = renders.slice(batch_start, batch_end)
    for (const render of next_batch.reverse()) {
    cards_loaded += 1
    render_gallery += `
        <div class="render-card">
            <h4>${render.tools}</h4>
            <div class="render-preview" style="background-image: url(${render.img});)"></div>
            <h5 class="render-year" style="color: gray; font-weight: 200;">${render.year}</h5>
            <h2 class="render-title">${render.title}</h2>
            <p class="render-desc">${render.desc}</p>
            <div class="render-tags">
                <p>#${render.engine}</p>
                <p>#${render.category}</p>
                <p>#${render.year}</p>
            </div>
        </div>
    `;
}
    gal_container.innerHTML = render_gallery;

    gal_container.insertAdjacentHTML('afterend', '<h3 id="load-more" style="display: block;" onclick="render_cards()"><-- Load More --></h3>');
}