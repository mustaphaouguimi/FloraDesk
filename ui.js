
const plantsContainer=document.getElementById("plants-container")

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


