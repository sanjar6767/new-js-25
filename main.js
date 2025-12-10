let body = document.body
let enter = document.getElementById("enter")
let hammasi = document.getElementById("hammasi")
let hammasi2 = document.getElementById("hammasi2")
let btn = document.getElementById("btn")




btn.addEventListener("click",(e)=>{
    hammasi.innerHTML = ``
    
   let url = `https://api.nationalize.io/?name=${enter.value}`
   
    fetch(url,{
    method:"GET",
    headers:{
        "Content-Type": "application/json",
    }
}).then((respons)=>{
    return respons.json()
}).then((data)=>{
    console.log(data)
    hammasi.innerHTML = `
    <div class = "idd">
    <h3 class = "one" >${data.country[0].country_id}.</h3>
    <h3 class = "two" >${data.country[1].country_id}.</h3>
    <h3 class = "thre">${data.country[2].country_id}.</h3>
    <h3>${data.country[3].country_id}.</h3>
    <h3>${data.country[4].country_id}.</h3>
    </div>
    <div class = "pro">
    <h3 class = "one" >${Math.round(data.country[0].probability*100)}%</h3>
    <h3 class = "two" >${Math.round(data.country[1].probability*100)}%</h3>
    <h3 class = "thre">${Math.round(data.country[2].probability*100)}%</h3>
    <h3>${Math.round(data.country[3].probability*100)}%</h3>
    <h3>${Math.round(data.country[4].probability*100)}%</h3>
    </div>
    `
    
    })

})