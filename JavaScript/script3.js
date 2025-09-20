var red = document.querySelector("#btn1");
var blue = document.querySelector("#btn2");
var green = document.querySelector("#btn3");

var right = document.querySelector("#right");
setTimeout(function())

red.addEventListener("click",function(){
  right.style.backgroundColor="aqua";
  right.innerHTML="<h1> chuthiya kata </h1>";

  alert("this , might be dangerous");
  
});

blue.addEventListener("click",function(){
  right.style.backgroundColor="yellow";
});
green.addEventListener("click",function(){
  right.style.backgroundColor="black";
});