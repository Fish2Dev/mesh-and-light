const col_container = document.getElementById('collect-container');

let render_collection = "";

let cards_loaded = 0;

let next_batch = [];
let batch_start = 0;
let batch_end = 0;

render_collections();

function render_collections() {
    document.getElementById('load-more')?.remove();
    batch_end = collections.length - cards_loaded;
    batch_start = Math.max(0, batch_end - 4);
    next_batch = collections.slice(batch_start, batch_end)
    for (const collection of next_batch.reverse()) {
    cards_loaded += 1
    render_collection += `
        <div class="collection" style="background-image: url(${collection.img_banner});">
            <h1 class="collect-title">${collection.title}</h1>
            <p class="collect-desc">${collection.desc}</p>
            <details class="collect-details">
                <summary class="collect-summary">View Collection</summary>
                <div class="collect-renders-container">
                    <div class="collect-render">
                        <div class="collect-render-img" style="background-image: url(${collection.renders[0].img});"></div>
                        <p class="collect-render-order">${collection.renders[0].order}</p>
                        <h2 class="collect-render-title">${collection.renders[0].title}</h2>
                    </div>
                    <div class="collect-render">
                        <div class="collect-render-img" style="background-image: url(${collection.renders[1].img});"></div>
                        <p class="collect-render-order">${collection.renders[1].order}</p>
                        <h2 class="collect-render-title">${collection.renders[1].title}</h2>
                    </div>
                    <div class="collect-render">
                        <div class="collect-render-img" style="background-image: url(${collection.renders[2].img});"></div>
                        <p class="collect-render-order">${collection.renders[2].order}</p>
                        <h2 class="collect-render-title">${collection.renders[2].title}</h2>
                    </div>
                    <div class="collect-render">
                        <div class="collect-render-img" style="background-image: url(${collection.renders[3].img});"></div>
                        <p class="collect-render-order">${collection.renders[3].order}</p>
                        <h2 class="collect-render-title">${collection.renders[3].title}</h2>
                    </div>
                </div>
            </details>
        </div>
    `;
}
    col_container.innerHTML = render_collection;

    col_container.insertAdjacentHTML('afterend', '<h3 id="load-more" style="display: block;" onclick="render_collections()"><-- Load More --></h3>');
}