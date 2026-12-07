import { afficher ,rechercherPlantes,supprimer,ouvrirModification,modifier,ajouter} from "./inventory.js"
import { calculeKpis ,calculePercentage,displayAdvice,displayWeather} from "./ui.js"
import { getWeather } from "./weather.js"
import {updateDialog,updateForm,priceRegix,nameRegix,categoryRegix,quantityRegix} from "./validation.js"
const inventaire=document.getElementById("inventaire")
const sections=document.querySelectorAll("main section")
const navButtons=document.querySelectorAll(".nav-btn")
const searchInput=document.getElementById("search-plant")
const filterSelect=document.getElementById("filtercategorie")
const plantsContainer=document.getElementById("plants-container")
const tripar=document.getElementById("tripar")
let kpis=document.getElementById("kpis")
const cityInput=document.getElementById("city-input")
const searchBtn=document.getElementById("search-city")

navButtons.forEach(button=>{
    button.addEventListener('click',()=>{
        navButtons.forEach(btn=>{
            btn.classList.remove("active")
        })
        button.classList.add("active");

        sections.forEach(section=>{
            section.classList.add("hidden")
        })
    const page=button.dataset.page
    document.getElementById(page).classList.remove("hidden")
    })
    
})
const menuToggle=document.getElementById("menu-toggle")
const sidebar=document.getElementById("sidebar")
const closeSideBarbtn=document.getElementById("close-sidebar")
console.log(document.images)
for (const element of document.images) {
    console.log(element)
    
}
console.log("Nombre d'images:", document.images.length);
Array.from(document.images).forEach(img=>{
    console.log("inm",img.src)
})
function openSidebar(){
    sidebar.classList.remove("-translate-x-full")

}
function closeSideBar(){
    sidebar.classList.add("-translate-x-full")
}

menuToggle.addEventListener("click",openSidebar);
closeSideBarbtn.addEventListener("click",closeSideBar)

navButtons.forEach(btn=>{
    btn.addEventListener("click",()=>{
            closeSideBar()
    })
})
let plantes=JSON.parse(localStorage.getItem("plantes")) 
console.log(plantes)

if(inventaire){
    afficher()
}

function appliquerFiltres(){
    rechercherPlantes(searchInput.value.trim(), filterSelect.value,tripar.value)
}
searchInput.addEventListener("input",appliquerFiltres)
filterSelect.addEventListener("change",appliquerFiltres)
tripar.addEventListener("change",appliquerFiltres)


plantsContainer.addEventListener("click",(e)=>{
    const btn=e.target.closest(".btn-delate");
    if(btn){
        const id=btn.dataset.id
        const confirmation=confirm("Voulez-vous vraiment supprimer cette plante?")
        if(confirmation)
        supprimer(id)
        return
    }
    const btnUpdate=e.target.closest(".btn-update")
    if(btnUpdate){
        ouvrirModification(btnUpdate.dataset.id)
    }
})

  

updateForm.addEventListener("submit", (e)=>{
    e.preventDefault()
const editPlant= document.getElementById("editPlant").value.trim()
const plantName= document.getElementById("plantName").value.trim()
const plantPrice=(document.getElementById("plantPrice").value)
const category=document.getElementById("category").value.trim()
const quantity=(document.getElementById("quantity").value)
if(!nameRegix.test(plantName)){
    alert("nom invalid: utilisez 2 à 30 lettres")
    return
}
if(!priceRegix.test(plantPrice)||Number(plantPrice)<=0){
    alert("prix invalid")
    return
}
if(!categoryRegix.test(category)){
    alert("category invalid")
    return
}
if(!quantityRegix.test(quantity)){
    alert("quantité invalide")
    return
}
if(editPlant){
    modifier(
        editPlant,
        plantName,
        plantPrice,
        category,
        quantity
    )
    }else{
        ajouter(plantName,plantPrice,category,quantity)
    }
    updateDialog.close()
    appliquerFiltres()
})
 document.getElementById("closebtnupdete").addEventListener('click',()=>{
    updateDialog.close()
 })


 document.getElementById("addplant").addEventListener("click",()=>{
    updateForm.reset()
    document.getElementById("editPlant").value=""
    updateDialog.showModal()
 })



if(kpis){
    calculeKpis()
}

if(percentage){
    calculePercentage()
}

async function searchWeather(){
    const city=cityInput.value.trim()
    if(!city){
        alert("veuillez saisir une ville")
        return;
    }
    searchBtn.disabled=true;
    searchBtn.textContent="chargement...";
    const weather=await getWeather(city)
    if(weather){
        displayWeather(weather);
        displayAdvice(weather)
    } else{
        alert("Ville introuvable ou erreur de connexion")
    }
    searchBtn.disabled=false;
    searchBtn.textContent="chercher"
}

searchBtn.addEventListener("click",searchWeather)
cityInput.addEventListener("keydown",(e)=>{
    if(e.key==="Enter"){
        searchWeather()
    }
})

