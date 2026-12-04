
const plantsContainer=document.getElementById("plants-container")
const kpis=document.getElementById("kpis")
const percentage=document.getElementById("percentage")
export function afficherplant(plantes){
    const card=`<div  class="w-full max-w-64 bg-gray-100 border border-[#2d9a6a] rounded-2xl p-3 flex flex-col gap-3">
                <div class="bg-[#2aa1e0] rounded-xl h-44 flex items-center justify-center overflow-hidden">
                    <img src="${plantes.image}" alt="${plantes.name}" class="h-full w-full object-cover">
                </div>
                <div class="flex flex-col items-start gap-2">
                    <p class="text-base font-somibold text-gray-900 leading-snug">${plantes.name}</p>
                    <span class="bg-[#2d9a6a] text-gray-700 text-xs font-medium px-3 py-1 rounded-md">${plantes.category}
                        </span>
                </div>
                <div class="flex flex-col gap-1">
                    <div class="flex items-center justify-between text-sm text-gray-800">
                        <span>quantité :${plantes.quantity}</span>
                        <span class="text-sm font-semibold text-[#3A6B35]">${plantes.price} DH</span>
                    </div>
                </div>
                <div class="flex items-center justify-between pt-1">
                    <span class="${plantes.quantity>5?'bg-[#E6F2E6] text-[#3A6B35]':'bg-red-200 text-red-700'}  text-xs font-medium px-3 py-1 rounded-md">${plantes.quantity > 5 ? "En stock" : "Critique"}</span>
                    <div class="flex items-center gap-3 text-gray-500">
                        <button type="button" data-id="${plantes.id}" aria-label="Modifier"
                            class="btn-update hover:text-gray-800 transition cursor-pointer">
                            <i class="fa-solid fa-pen-to-square text-sm"></i>
                        </button>
                        <button type="button" data-id="${plantes.id}" aria-label="Supprimer" id="btn-supprimer"
                            class="btn-delate hover:text-gray-800 transition cursor-pointer">
                            <i class="fa-solid fa-trash-can text-sm"></i>
                        </button>
                    </div>
                </div>
            </div>
            `;
           
 plantsContainer.innerHTML+=card
}
let plantes=JSON.parse(localStorage.getItem("plantes"))

for (const element of plantes) {
 console.log(element.price,typeof element.quantity)   
}
console.log(typeof(plantes))
const valeurTotal=plantes.reduce((acc,plante)=>{
    return acc+(plante.price*plante.quantity)
},0)

console.log(valeurTotal)
console.log(typeof(plantes.quantity))

const qteTotal=plantes.reduce((acc,plante)=>{
    return acc + Number(plante.quantity)
},0)
console.log("gati",qteTotal)

let totalCategories=new Set(
    plantes.map(plante=>(plante.category))
)
console.log(totalCategories.size)
let stockcritique=plantes.filter(plante=>plante.quantity<=5)
console.log(stockcritique.length)
let percentagear=plantes.filter(plante=>plante.category==="Aromatique")
console.log("pecetage",percentage)

export function calculeKpis(){
    kpis.innerHTML+=`
    <div class="bg-gray-100 rounded-xl  p-4 flex items-center gap-3 min-w-0">

                    <i class="fa-solid fa-seedling text-2xl text-[#315343]"></i>

                    <div class="min-w-0">
                        <span class="text-lg font-bold text-gray-900">${totalCategories.size}</span>
                        <p class="text-xs text-gray-500">Référances</p>
                    </div>
                </div>
                <div class="bg-gray-100 rounded-xl p-4 flex items-center gap-3  min-w-0">
                    <div>
                        <i class="fa-solid fa-box text-2xl text-[#315343]"></i>
                    </div>
                    <div>
                        <span class="text-lg font-bold text-gray-900">${qteTotal}</span>
                        <p class="text-xs text-gray-500">Qté total</p>
                    </div>

                </div>
                <div class="bg-gray-100 rounded-xl p-4 flex items-center gap-3 min-w-0">
                    <div>
                        <i class="fa-solid fa-coins text-2xl text-[#315343]"></i>
                    </div>
                    <div>
                        <span class="text-lg font-bold text-gray-900">${valeurTotal} MAD</span>
                        <p class="text-xs text-gray-500">Valeur totale</p>
                    </div>
                    </div>
                <div class="bg-gray-100 rounded-xl border-1 border-red-200 p-4 flex items-center gap-3 min-w-0">
                    <div>
                        <i class="fa-solid fa-triangle-exclamation text-2xl text-red-200"></i>
                    </div>
                    <div>
                        <span class="text-lg font-bold text-gray-900">Stock critique</span>
                        <p class="text-xs text-red-500">${stockcritique.length} plantes</p>
                    </div>
                </div>
            </div>
    `
}


let OrnementalePercentage=plantes.filter(plante=>plante.category==="Plante ornementale")
let fruitières=plantes.filter(plante=>plante.category==="Arbre fruitier")
let aromatique=plantes.filter(plante=>plante.category==="Aromatique")
let intérieur=plantes.filter(plante=>plante.category==="Plante d'intérieur")
let succulente=plantes.filter(plante=>plante.category==="Succulente")
let len=plantes.length


export function calculePercentage(){
    percentage.innerHTML+=`
    <div class="flex flex-col gap-3 w-full sm:min-w-44 sm:w-auto">
                            <div class="flex items-center justify-between gap-6">
                                <div class="flex items-center gap-2.5">
                                    <span class="w-3 h-3 rounded-full bg-[#2d9a6a] inline-block"></span>
                                    <span class="text-sm font-medium text-gray-700">Ornementale</span>
                                </div>
                                <span class="text-sm font-medium text-gray-800">${(OrnementalePercentage.length/len)*100} %</span>
                            </div>
                            <div class="flex items-center justify-between gap-6">
                                <div class="flex items-center gap-2.5">
                                    <span class="w-3 h-3 rounded-full bg-[#2aa1e0] inline-block"></span>
                                    <span class="text-sm font-medium text-gray-700">Aromatique</span>
                                </div>
                                <span class="text-sm font-medium text-gray-800">${(aromatique.length/len)*100} %</span>
                            </div>
                            <div class="flex items-center justify-between gap-6">
                                <div class="flex items-center gap-2.5">
                                    <span class="w-3 h-3 rounded-full bg-[#f5b82e] inline-block"></span>
                                    <span class="text-sm font-medium text-gray-700">Fruitières</span>
                                </div>
                                <span class="text-sm font-medium text-gray-800">${(fruitières.length/len)*100} %</span>
                            </div>
                            <div class="flex items-center justify-between gap-6">
                                <div class="flex items-center gap-2.5">
                                    <span class="w-3 h-3 rounded-full bg-[#f5b82e] inline-block"></span>
                                    <span class="text-sm font-medium text-gray-700">Succulente</span>
                                </div>
                                <span class="text-sm font-medium text-gray-800">${(succulente.length/len)*100} %</span>
                            </div>
                            <div class="flex items-center justify-between gap-6">
                                <div class="flex items-center gap-2.5">
                                    <span class="w-3 h-3 rounded-full bg-[#f5b82e] inline-block"></span>
                                    <span class="text-sm font-medium text-gray-700">intérieur</span>
                                </div>
                                <span class="text-sm font-medium text-gray-800">${(intérieur.length/len)*100} %</span>
                            </div>
                        </div>
    `
}

