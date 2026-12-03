import {afficherplant} from "./ui.js"
let plantes=JSON.parse(localStorage.getItem("plantes")) 

export async function afficher() {
    try {
        let plantes=JSON.parse(localStorage.getItem("plantes"))
        if(!plantes){
        const response = await fetch("./plants.json")
        if (!response.ok) throw new Error(response.status)
        const data = await response.json()
        console.log(data)
        plantes=data.plants
        console.log("pl",plantes)
        localStorage.setItem("plantes",JSON.stringify(plantes))
        }
        plantes.forEach((element) => {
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
console.log(plantes)

export function rechercherPlantes(rechercher ,categorie,tri){
    const plantes=JSON.parse(localStorage.getItem("plantes")) 
    const resultat=plantes.filter(plante=>{
        const matchName=plante.name.toLowerCase().includes(rechercher.toLowerCase())
        const matchCategory=categorie==="" || plante.category===categorie;
        return matchName && matchCategory
    })
    switch(tri){
        case "nom (A-Z)":
            resultat.sort((a,b)=>a.name.localeCompare(b.name))
            break
        case "nom (Z-A)":
            resultat.sort((a,b)=>b.name.localeCompare(a.name)) 
            break  
        case "prix croissant" :
            resultat.sort((a,b)=>a.price-b.price)
            break
        case "prix décroissant" :
            resultat.sort((a,b)=>b.price-a.price)
            break
        case "quantité"   :
            resultat.sort((a,b)=>b.quantity-a.quantity)
            break        
    }
    afficherPlantes(resultat)
}

const btnSupprimer=document.getElementById("btn-supprimer")
const plantsContainer=document.getElementById("plants-container")


export function supprimer(id){
    let plantes=JSON.parse(localStorage.getItem("plantes"))
  console.log(plantes)

    plantes=plantes.filter(plante=>plante.id!=id);
    localStorage.setItem("plantes",JSON.stringify(plantes))
    afficherPlantes(plantes)

}

export function ouvrirModification(id){
    const plantes=JSON.parse(localStorage.getItem('plantes'))
    const plante=plantes.find(p=>p.id==id)
    if(!plante) return
    document.getElementById("editPlant").value=plante.id
    document.getElementById("plantName").value=plante.name
    document.getElementById("plantPrice").value=plante.price
    document.getElementById("category").value=plante.category
    document.getElementById("quantity").value=plante.quantity
    document.getElementById("updateDialog").showModal()
}

export function modifier(id,name,price,category,quantity){
    let plantes=JSON.parse(localStorage.getItem("plantes"))
    plantes=plantes.map(p=>p.id==id?{...p,name,price,category,quantity}:p)
    localStorage.setItem("plantes",JSON.stringify(plantes))
}

export function ajouter(name,price,category,quantity,image){
    const plantes=JSON.parse(localStorage.getItem('plantes'))
    const newPlant={
        id:Date.now(),
        name,
        price,
        category,quantity,
image: image || "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=400&q=80"
    }
    console.log("image",image)
    plantes.push(newPlant)
    localStorage.setItem("plantes",JSON.stringify(plantes))

}