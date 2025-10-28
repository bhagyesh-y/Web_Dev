// practicing for in loop in js 

// console.warn("this is a warning")
// console.log("this a simple log")
// console.error("this is a error")
// alert("this is a alert")

// var a = confirm("Are you eligible to voting")
// console.log(a)
// above confirm will show values in boolean data type i.e. true or false 
let input = prompt("enter your age")
input=Number(input) /*this will simply convert input string to number*/
console.log(input)
if (input>18) {
    console.log("you are eligible for voting")
} else {
    console.log("you are not eligible for voting")
}

let time = 12
if (time<12){
    console.log("good morning")
}else{
    console.log("good afternooon")
}


let Location = {
    Meghna:"dombivali",
    ansh:"thane",
    preksha:"kalyan",
    misbah:"mumbra",
}
console.log(Location)
console.log(Location.Meghna)
// objects ---
let obj = {
    myName:"bhagyesh",
    myClass:12,
    "my sis":"dhanu",
    rollno:59,
    location:"sangli",
    email:"bgy@gmail.com",
}
console.log(obj.rollno)
console.log(obj["location"])
// above are the 2 methods of accessing values from an object
obj.myClass = 13
console.log(obj)
 Object.freeze(obj) //this will freeze the object from updating values 
obj.myClass = 14
console.log(obj)
console.log(obj.mysis)
