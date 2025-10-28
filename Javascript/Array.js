let array = [1, 2, 3, 6, 7]
//    index  0  1  2  3  4 
console.log(array)
array[2] = 520
console.log(array.length)
console.log(array[0], array[2])
console.log(array[1])
console.log(array[2])
console.log(array[3])
console.log(array[4])
console.log(array)
console.log(typeof array)

// array methods

// converting an array to string
console.log(array.toString())

console.log(array.join(" and "))/* in between parenthesis spaces are imp*/
console.log(array.pop()) /*pop method will pop put the last element in an array*/
console.log(array.push("Bhagyesh", 23)) /*push method will add that element in the end of an array & prints the length of  that array*/
console.log(array)
console.log(array.shift())/*shift method will remove first element*/
console.log(array)
console.log(array.unshift("dhanu"))
console.log(array)
delete array[0]
console.log(array)

let a = [1, 2, 3, 4]
let b = [8, 7, 6, 4]
let c = ['banana', 'mango', 'apple']
let Bhagyesh = a.concat(b, c)
console.log(Bhagyesh)
console.log(c.sort())
const m = [1, 2, 3, 4, 5, 6]
// console.log(m.sort())
console.log(m.splice(1, 2, 223, 332))
console.log(m)
let z = [22, 33, 66, 44, 55]
console.log(z.slice(3))
console.log(z)

// loops 
const bgy = [1, 62, 2, 53, 4, 5]
for (let index = 0; index < bgy.length; index++) {
    const element = bgy[index];
    console.log(element)
}

bgy.forEach((value, index, arr) => {
    console.log(value, index, arr)
});

let obj = {
    a: 1,
    b: 2,
    c: 3
}
for (const key in obj) {
    if (Object.hasOwnProperty.call(obj, key)) {
        const element = obj[key];
        console.log(key, element)
    }
}
for (const iterator of bgy) {
    console.log(iterator)
}


let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let newarr = []
for (let index = 0; index < arr.length; index++) {
    const element = arr[index];
    newarr.push(element ** 3)
}
console.log(newarr)
//  simple way of doing above task is below
let nearr = arr.map(e => {
    return e**2
})
console.log(nearr)

const greaterthanseven = (e)=>{
    if (e>7){
        return true
    }
    return false
}
console.log(arr.filter(greaterthanseven))


let arr2 = [1,2,3,4,5,6]
const red = (a,b)=>{
    return a+b
}
console.log(arr2.reduce(red))


let Name = "rajveer"
console.log(Name.slice(2,4))
// Name.slice(2,4)