// console.log("Hello")

// console.warn("o bhai")
// prompt("who are you")
// var a = Number(prompt("enter the number in maths"))
// var b = Number(prompt("enter the number in english"))
// var c = Number(prompt("enter the number in hindi"))
// console.log("enter the number in maths -",a)
// console.log("enter the number in english -",b)
// console.log("enter the number in hindi -",c)
// console.log(a+b+c)
// var age = Number(prompt("Enter your age"))
// if(age>18){
//     console.log("you can vote")
// }else {
//     console.log("you can watch  pogo")
// }
var mat = Number(prompt("Enter your mark"))
var hindi = Number(prompt("Enter your mark"))
var english = Number(prompt("Enter your mark"))
var total = (mat+hindi+english)/3
if(total>90){
    console.log("excellent chacha")
}
    else if(total>70){
        console.log("medium chacha")
    }
    else if(total>50){
        console.log("bas thik chacha")
    }
    else{
        console.log("gand mar gyi chacha")
    }


