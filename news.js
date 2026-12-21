const news_container = document.getElementById('news-container');

let render_news_html = "";

let cards_loaded = 0;

let next_batch = [];
let batch_start = 0;
let batch_end = 0;

render_news();

function render_news() {
    document.getElementById('load-more')?.remove();
    batch_end = news_posts.length - cards_loaded;
    batch_start = Math.max(0, batch_end - 4);
    next_batch = news_posts.slice(batch_start, batch_end)
    for (const news_post of next_batch.reverse()) {
    cards_loaded += 1
    render_news_html += `
        <div class="news-post-card">
            <div class="post-img" style="background-image: url(${news_post.img})"></div>
            <h6 class="post-date">${news_post.date}</h6>
            <h2 class="post-title">${news_post.title}</h2>
            <p class="post-desc">${news_post.desc}</p>
        </div>
    `;
}
    news_container.innerHTML = render_news_html;

    news_container.insertAdjacentHTML('afterend', '<h3 id="load-more" style="display: block;" onclick="render_news()"><-- Load More --></h3>');
}