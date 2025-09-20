var main = document.querySelector("#main");
var circle = document.querySelector("#circle");
var h1 = document.querySelector("h1");

main.addEventListener("mousemove",function(dets){
    circle.style.left=`${dets.x + 10}px`;
    circle.style.top=`${dets.y + 10}px`;
})
h1.addEventListener("mouseenter",function(){
    circle.style.scale="3";
})

h1.addEventListener("mouseleave",function(){
    circle.style.scale="1";
})