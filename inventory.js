import {afficherplant} from "./ui.js"

export async function afficher() {
    try {
        const response = await fetch("./plants.json")
        if (!response.ok) throw new Error(response.status)
        const data = await response.json()
        localStorage.setItem("plantes",JSON.stringify(data))
        data.plants.forEach((element) => {
            afficherplant(element)
        });
    } catch (error) {
        console.log(error)
    }
}

export function afficherPlantes(liste){
    const container= document.getElementById("plants-container")
    container.textContent="";
    if(liste.length===0){
        container.innerHTML=`
        <p class ="text-gray-500 col-span-full text-center">Aucane plante trouvée</p>`
        return
    }
    liste.forEach(plante=>{
        afficherplant(plante)
    })
}

export function rechercherPlantes(rechercher){
    const plantes=JSON.parse(localStorage.getItem("plantes")) 
    const resultat=plantes.plants.filter(plante=>plante.name.toLowerCase().includes(rechercher.toLowerCase()))
    afficherPlantes(resultat)
}