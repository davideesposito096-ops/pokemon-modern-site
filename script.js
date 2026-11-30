document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('pokemon-container');
    const searchInput = document.getElementById('pokemon-search');
    const loader = document.querySelector('.loader-wrapper');

    let allPokemon = [];

    // Nascondi il loader dopo il caricamento
    const hideLoader = () => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    };

    // Funzione per recuperare i dati dei Pokémon
    async function fetchPokemon() {
        try {
            // Prendiamo i primi 50 Pokémon per velocità
            const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=50');
            const data = await response.json();
            
            const promises = data.results.map(async (pokemon) => {
                const res = await fetch(pokemon.url);
                return await res.json();
            });

            allPokemon = await Promise.all(promises);
            displayPokemon(allPokemon);
            hideLoader();
        } catch (error) {
            console.error("Errore nel caricamento dei Pokémon:", error);
            container.innerHTML = "<p>Errore nel caricamento. Riprova più tardi.</p>";
            hideLoader();
        }
    }

    // Funzione per visualizzare i Pokémon nella griglia
    function displayPokemon(pokemonList) {
        container.innerHTML = '';
        pokemonList.forEach((pokemon, index) => {
            const card = document.createElement('div');
            card.classList.add('pokemon-card', 'animate-pop');
            card.style.animationDelay = `${index * 0.05}s`;

            const type = pokemon.types[0].type.name;
            const image = pokemon.sprites.other['official-artwork'].front_default;

            card.innerHTML = `
                <div class="card-inner">
                    <img src="${image}" alt="${pokemon.name}">
                    <h3>${pokemon.name}</h3>
                    <span class="type-badge" style="background: ${getTypeColor(type)}">${type}</span>
                </div>
            `;
            container.appendChild(card);
        });
    }

    // Gestione della ricerca
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = allPokemon.filter(p => p.name.includes(searchTerm));
        displayPokemon(filtered);
    });

    // Colori per i tipi
    function getTypeColor(type) {
        const colors = {
            fire: '#FDDFDF',
            grass: '#DEFDE0',
            electric: '#FCF7DE',
            water: '#DEF3FD',
            ground: '#f4e7da',
            rock: '#d5d5d4',
            fairy: '#fceaff',
            poison: '#98d7a5',
            bug: '#f8d5a3',
            dragon: '#97b3e6',
            psychic: '#eaeda1',
            flying: '#F5F5F5',
            fighting: '#E6E0D4',
            normal: '#F5F5F5'
        };
        return colors[type] || '#777';
    }

    fetchPokemon();
});