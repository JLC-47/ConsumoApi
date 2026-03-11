const API = "https://rickandmortyapi.com/api/character";

let characters = [];

export async function loadData(){

    characters = [];

    for(let page = 1; page <= 15; page++){

        const response = await fetch(API + "?page=" + page);
        const data = await response.json();

        characters = characters.concat(data.results);
    }

    return characters;
}

export function searchCharacter(name){

    return characters.filter(function(char){
        return char.name.toLowerCase().includes(name.toLowerCase());
    });

}