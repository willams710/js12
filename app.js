// // 1-PI - Aylana radiusi
// console.log(Math.PI); //3.14

// let radius = 5 
// let aylanauzunligi = 2 * Math.PI * radius

// // 2-Pow - Darajaga Ko'paytirish
// console.log(Math.pow(5,2));

// // 3-sqrt - kvadrat ildizni topish
// console.log("Sqrt -> " , Math.sqrt(9));
// console.log("Sqrt -> " , Math.sqrt(36));

// //  4 - Round - Eng yaqin songa yahlitlaydi
// let num4 = 5.6
// console.log("Round ->" , Math.round(num4));

// // 5 - ceil -> doim baland songa yaxlitlaydi
// let num5 = 7.1
// console.log("ceil ->" , Math.ceil(num5));

// // 6 - floor -> Doim pastgi songa yaxlitlaydi
// let num6 = 7.9
// console.log("Floor ->" , Math.floor(num6));

// // 7 - Trunc berilgan sonni yaxlitlab butun son qilib beradi
// let num7 = 3.7
// console.log("Trunc -> " , Math.trunc(num7));

// // 8 - Max - eng baland sonni qaytaradi
// console.log('max ->', Math.max(30,40,45));

// let numbers = [13,24,1232,24]
// console.log(Math.max(...numbers));


// // 9 - MIn - eng kichik sonni qyataradi
// console.log('min ->', Math.min(3768,67,424));
// console.log(Math.min(...numbers));


// //  10 - random - tasodifiy son chiqarish uchun
// console.log(Math.random());
// console.log(Math.floor(Math.random() * 10));

// console.log("  ");
// console.log("  ");
// console.log("  ");
// console.log("  ");
// console.log("  ");
// console.log("  ");
// console.log("  ");



let exam1 = 4.6
console.log( Math.round(exam1));

let exam2 = 3.1
console.log( Math.ceil(exam2));

let exam3 = 9.9
console.log(Math.floor(exam3));

let exam4 = 7.8
console.log( Math.trunc(exam4));

let exam5 = prompt("Son kiriting")
if (exam5 < 0) {
    console.log("Manfiy");
}
else if(exam5 == 0){
    console.log("Son 0ga teng ");
    
}
else {
    console.log("Musbat");
}

let exam6 = prompt("1 - sonni kiriting")
let exam7 = prompt("2 - sonni kiriting")

console.log(Math.pow(exam6, exam7));


let exam8 = prompt("Kvadratni ildizini ko'rish uchun sonni yozing")
console.log(Math.sqrt(exam8));

let exam9 = prompt("First Number")
let exam10 = prompt("Second Number")
let exam11 = prompt("Third Number")
if (exam9 > exam10 & exam9 > exam11){
    console.log(exam9)
}
else if (exam10 > exam9 & exam10 > exam11){
    console.log(exam10)
}
else {
    console.log(exam11)
}


let exam12 = prompt("First Number")
let exam13 = prompt("Second Number")
let exam14 = prompt("Third Number")
if (exam12 < exam13 & exam9 < exam14){
    console.log(exam12)
}
else if (exam13 < exam12 & exam13 < exam14){
    console.log(exam13)
}
else {
    console.log(exam14)
}