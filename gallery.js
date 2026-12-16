const gal_container = document.getElementById('gallery-container')

let render_gallery = "";

for (const render of renders.reverse()) {
    render_gallery += `
        <div class="render-card">
            <h4>${render.tools}</h4>
            <div class="render-preview" style="background-image: url(${render.img});)"></div>
            <h5 class="render-year">${render.year}</h5>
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