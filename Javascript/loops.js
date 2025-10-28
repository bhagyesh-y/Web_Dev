// simple for loop 
let a = 1;

for (let i = 0; i < 100; i++) {
    console.log(a + i);
}
let b = 2
for (let i = 0; i < 200; i++) {
    console.log(b + i)

}

//  for in loop
let obj = {
    Name: "Bhagyesh",
    Age: "23",
    Subject: "Cs",
    Friend: "Vishu",
    Sister : "Dhanu"
}

for (const key in obj) {

    console.log(key, obj[key])
}

// for of loop 
for (const c of "Bhagyesh") {
    console.log(c)
}


//     let i = 0
//     while (i<5) {
//         console.log(i)
//         i++;
//     }



//     // Example: Loop with custom update expression , increament and decreament 
let Swapy = 0;
for (let i = 0; i < 10; Swapy += 2, i++) {
    console.log("Iteration " + (i + 1) + ", Swapy: " + Swapy);
}

for (let i = 4; i >= 0; i--) {
    console.log(i);
}


// for of loop 
let colors = {
    55: "GREEN",
    WHITE: "44",
    navy: "33"
}

for (const c of "44") {
    console.log(c);
}

// while loop example
let x = 1;

while (x <= 5) {
    console.log(x); // Print the current value of 'x' to the console
    x++; // Increment the value of 'x' by 1 for the next iteration
}


// do while loop example
let count = 4;

do {
    console.log(count);
    count++;
} while (count <= 5);

let Bhagyesh = 10;
do {
    console.log(Bhagyesh)
    Bhagyesh++
} while (Bhagyesh <= 12);
