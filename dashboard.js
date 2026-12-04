let plantes=JSON.parse(localStorage.getItem("plantes"))

export function calculReferance(plantes){

}

const sum=plantes.price.reduce((acc,plante)=>{
    return acc+(plante.price*plante.quantity)
},0)

console.log(sum)