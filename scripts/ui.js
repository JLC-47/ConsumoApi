const loadBtn = document.getElementById("button");
const searchInput = document.querySelector("input");

const statusEl = document.getElementById("status");
const postsContainer = document.getElementById("postsContainer");

export function addLoadBtnEvent(loadData){

    loadBtn.addEventListener("click", async function(){

        statusEl.textContent = "Cargando...";

        const characters = await loadData();

        renderPosts(characters);

        statusEl.textContent = "Personajes cargados: " + characters.length;

    });

}

export function addSearchInputEvent(searchCharacter){

    searchInput.addEventListener("input", function(){

        const value = searchInput.value;

        const filtered = searchCharacter(value);

        renderPosts(filtered);

    });

}

function renderPosts(data){

    postsContainer.innerHTML = "";

    data.forEach(function(char){

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
        <img src="${char.image}" width="80">
        <div>
        <h3>${char.name}</h3>
        <p>Estado: ${char.status}</p>
        <p>Genero: ${char.gender}</p>
        </div>
        `;

        postsContainer.appendChild(card);

    });

}