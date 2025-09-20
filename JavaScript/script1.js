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