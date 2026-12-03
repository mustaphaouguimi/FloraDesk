import { afficher ,rechercherPlantes,supprimer,ouvrirModification,modifier,ajouter} from "./inventory.js"
const inventaire=document.getElementById("inventaire")
const sections=document.querySelectorAll("main section")
const navButtons=document.querySelectorAll(".nav-btn")
const searchInput=document.getElementById("search-plant")
const filterSelect=document.getElementById("filtercategorie")
const plantsContainer=document.getElementById("plants-container")
const tripar=document.getElementById("tripar")
console.log(tripar)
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
    document.getElementById(page)?.classList.remove("hidden")
    })
    
})

const menuToggle=document.getElementById("menu-toggle")
const sidebar=document.getElementById("sidebar")
const closeSideBarbtn=document.getElementById("close-sidebar")
const overlay=document.getElementById("sidebar-overlay")

function openSidebar(){
    sidebar.classList.remove("-translate-x-full")
        overlay?.classList.remove("hidden")

}
function closeSideBar(){
    sidebar.classList.add("-translate-x-full")
    overlay?.classList.add("hidden")
}

menuToggle?.addEventListener("click",openSidebar);
closeSideBarbtn?.addEventListener("click",closeSideBar)
overlay?.addEventListener("click",closeSideBar)

document.querySelectorAll(".nav-btn").forEach(btn=>{
    btn.addEventListener("click",()=>{
        if(window.innerWidth<768){
            closeSideBar()
        }
    })
})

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
        supprimer(id)
        return
    }
    const btnUpdate=e.target.closest(".btn-update")
    if(btnUpdate){
        ouvrirModification(btnUpdate.dataset.id)
    }
})

const updateDialog=document.getElementById("updateDialog")
const updateForm=document.getElementById("updateForm")
const priceRegix=/^\d{1,6}(.d{1,2})?$/
const nameRegix=/^[A-Za-zÀ-ÿ' -]{2,50}$/
const categoryRegix=/^[A-Za-zÀ-ÿ' -]{2,50}$/
const quantityRegix=/^\d+$/  

updateForm.addEventListener("submit", (e)=>{
    e.preventDefault()
const editPlant= document.getElementById("editPlant").value.trim()
console.log(editPlant)
const plantName= document.getElementById("plantName").value.trim()
console.log(plantName)
const plantPrice=(document.getElementById("plantPrice").value)
console.log(plantPrice)
const category=document.getElementById("category").value.trim()
console.log(category)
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


//  updateForm.addEventListener("submit",(e)=>{
//     e.preventDefault()
//     const id=  document.getElementById("editPlant").value
//     const name= document.getElementById("plantName").value.trim()
//     const price=Number(document.getElementById("plantPrice").value)
//     const category=  document.getElementById("category").value.trim()
//     const quantity= Number(document.getElementById("quantity").value)
//      const image=document.getElementById("plantImage").value.trim()
//      if(id){
//         modifier(id,name,price,category,quantity)
//      }else{
//      ajouter(name,price, category,quantity,image)
// }
//      updateDialog.close()
//      appliquerFiltres()
//  })