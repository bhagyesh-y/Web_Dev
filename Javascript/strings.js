let a = "bhagyesh"
console.log(a[0])
console.log(a[1])
console.log(a[2])
console.log(a[4])

console.log(a.length)

// Template Literals
let Bro= "Bhagyesh"
let Sis = " Bhagyashri"
console.log(Sis.length)
console.log("His name is " + Bro + "  and Her name is " + Sis)
console.log(`his name is ${Bro } and her name is ${Sis}`)
// string interpolation
let nav=`vishu`
let age = 24
let message = `my name is ${nav} amd my age is ${age}`
console.log(message)

let newUser = `me`
let gameUser = 25
let FinalOutput = `congratulations , your number is ${newUser}  \n${gameUser}`
console.log(FinalOutput)

let b ="ViratKohli"
console.log(b.toUpperCase())
console.log(b.toLowerCase())
// Above are the functions so we need parenthesis i.e.double brackets to run 

console.log(b.length)
//  above - length is property , it doesnt need brackets to run 

console.log(b.slice(1,3))
console.log(b.slice(0,6))
// above- always remember , counting starts from 0 and it doesnt counts last digit

console.log(b.slice(2))

console.log(b.replace("ashri" ,"esh"))
// in case , if it has two occurances , then it will change th first one only

console.log(a.concat(b))
console.log(b.trim()) 
// trim is for removing the white spaces from strings

console.log(b)

let sentence =`The name "bhagyesh"`
console.log(sentence)

let multilineString = `
  This is a multiline string.
  It can span multiple lines.
  No need for explicit line breaks.
`
console.log(multilineString)

// escape sequence characters 
let adam = `his mom is \`michel\``
console.log(adam)
let dan = `his father  is \n jack`

console.log(dan)
let virat = `his son  is \t akaay`
console.log(virat)
let anushka = `her daughter is \r vamika`
console.log(anushka)