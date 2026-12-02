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

export function rechercherPlantes(rechercher ,categorie){
    const plantes=JSON.parse(localStorage.getItem("plantes")) 
    const resultat=plantes.plants.filter(plante=>{
        const matchName=plante.name.toLowerCase().includes(rechercher.toLowerCase())
        const matchCategory=categorie==="" || plante.category===categorie;
        return matchName && matchCategory
    })
    afficherPlantes(resultat)
}

const btnSupprimer=document.getElementById("btn-supprimer")
const plantsContainer=document.getElementById("plants-container")


plantsContainer.addEventListener("click",(e)=>{
    const btn=e.target.closest('button')
    const id=Number(btn.dataset.id)
    try {
        const response= fetch(``)
    } catch (error) {
        
    }
})