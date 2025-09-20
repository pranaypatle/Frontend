//arry me 10 no add karo (0-10)
// var arr =[];
// for(var i=0;i<11;i++){
//     arr.push(i);
// }

//array mein 5 value add karni hai alternate 0 5 15 20 30
// var arr =[];
// for(var i=0;i<31;i+=5){
//     if(i === 10 || i=== 25 ){
       
//     }
//     else{
//         arr.push(i);
//     }
// }

//ek array banao jisme 8 number ho, saree number koo 3 se multipli krke print karo

var arr = [1,2,3,4,5,6,7,8]
arr.forEach(function(val){
    console.log(val*3)
})
// array ke sath index print karna ho
var arr2 = [1,2,3,4,5,6,7,8]
arr2.forEach(function(val,idx){
    console.log(val*3,idx)
})