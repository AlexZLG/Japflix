const URL = "https://japceibal.github.io/japflix_api/movies-data.json";
let movies = [];

fetch(URL)
    .then((response) => response.json())
    .then(data => { 
        movies = data;
    })
    .catch(error => {
        console.error('Error al cargar el fetch con la informacion de la pelicula:', error);
});

const btnBuscar = document.getElementById("btnBuscar");
const inputBuscar = document.getElementById("inputBuscar");
const lista = document.getElementById("lista");

btnBuscar.addEventListener("click", () => {
    const searchText = inputBuscar.value.trim().toLowerCase();
    lista.innerHTML = "";
    const filtradas = movies.filter(movie =>
        (movie.title || "").toLowerCase().includes(searchText) ||
        (movie.tagline || "").toLowerCase().includes(searchText) ||
        (movie.overview || "").toLowerCase().includes(searchText) ||
        (movie.genres || []).some(g => (g.name || "").toLowerCase().includes(searchText))
    );
    if (filtradas.length === 0) {
        lista.innerHTML = `<li class="list-group-item bg-dark text-light text-center">No se encontraron resultados</li>`;
        return;
    }
    filtradas.forEach(movie => {
        const item = document.createElement("li");
        item.classList.add( "card", "bg-dark", "text-light", "border-0", "shadow-lg", "p-3", "mb-3","rounded-4");
        item.style.cursor = "pointer";
        item.innerHTML = `
        <div>
        <h5>${movie.title || ""}</h5>
        <p class="text-muted m-0">${movie.tagline || ""}</p>
        </div>
        <div>${Stars(movie.vote_average) || ""}</div>`;
        item.addEventListener('click', () => Mostrar(movie));
        lista.appendChild(item);
    });
});
function Stars (vote_average) {
    const stars = Math.round(vote_average / 2);
    let innerHTML = '';
    for (let i= 1; i <=5; i++) {
        innerHTML += `<span class="fa fa-star${i <= stars ? ' checked' : ''}" style="color:${i <= stars ? '#ffd000ff' : '#ffffffff'}"></span>`;
    }
    return innerHTML;
}

function MostrarDetalles(){
    if(document.getElementById('Container')) return;
    const p = document.createElement('div');
    p.id = 'Container';
    p.style.display = 'none';
    p.style.position = 'fixed';
    p.style.top = '0';
    p.style.left = '0';
    p.style.right = '0';
    p.style.background = '#111';
    p.style.color = '#fff';
    p.style.padding = '0.8rem 1rem';
    p.style.zIndex = '2000';
    p.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem">
            <div>
                <h5 id="Titulo" style="margin:0"></h5>
                <p id="Info" style="margin:0.4rem 0;color:#ddd"></p>
                <div id="Generos" style="color:#bdbdbd"></div>
            </div>
            <div id="Contenedor2" style="text-align:right"></div>
        </div>
    `;
    document.body.insertBefore(p, document.body.firstChild);
}

function formatMoney(n){ return (Number(n) || 0).toLocaleString(); }

function InsertarDetalles(movie){
    const container = document.getElementById('Contenedor2'); 
    if(!container) return;
    container.innerHTML = '';
    const btn = document.createElement('button');
    btn.className = 'btn btn-sm btn-secondary';
    btn.textContent = 'Más detalles ▾';
    btn.addEventListener('click', ()=>{
        const existing = container.querySelector('.extra');
        if(existing){ existing.remove(); return; }
        const div = document.createElement('div');
        div.className = 'extra';
        div.style.background = '#222';
        div.style.padding = '0.5rem';
        div.style.borderRadius = '4px';
        div.style.marginTop = '0.5rem';
        const year = movie.release_date ? String(movie.release_date).split('-')[0] : 'N/A';
        div.innerHTML = `
            <div>Año: ${year}</div>
            <div>Duración: ${movie.runtime ?? 'N/A'} min</div>
            <div>Presupuesto: $${formatMoney(movie.budget)}</div>
            <div>Ganancias: $${formatMoney(movie.revenue)}</div>
        `;
        container.appendChild(div);
    });
    container.appendChild(btn);
}



function Mostrar(movie){
    MostrarDetalles();
    document.getElementById('Titulo').textContent = movie.title || '';
    document.getElementById('Info').textContent = movie.overview || '';
    document.getElementById('Generos').textContent = (movie.genres || []).map(g=>g.name||g).join(', ');
    InsertarDetalles(movie);
    document.getElementById('Container').style.display = 'block';
}

document.addEventListener('DOMContentLoaded', () => MostrarDetalles());
