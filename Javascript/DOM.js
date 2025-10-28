// targetting elements by class names in js 
let bhagyesh = document.getElementsByClassName("box")
console.log(bhagyesh)

bhagyesh[3].style.backgroundColor = "red"

// targetting elements by id name in js
document.getElementById("red").style.backgroundColor = "green"

// targetting elements by query selector (query selector will work only first query i.e. class)
document.querySelector(".box").style.backgroundColor = "navy";

// in case if we want to target all elements then we will use following query selector  
document.querySelectorAll(".box").forEach(e =>{
    e.style.backgroundColor = "purple"
})
  
 let b = document.getElementsByTagName("div")
console.log(b)

console.log(b[4].matches(".box"))

console.log(b[3].matches("#red"))
// while making notes , do check other two methods also and write it down 

