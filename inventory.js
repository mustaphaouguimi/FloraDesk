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

