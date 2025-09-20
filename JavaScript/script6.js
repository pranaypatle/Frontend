var tl = gsap.timeline()
tl.from("#nav h1",{
    y: -30,
    opacity:0,
    Delay: 0.5
})
.from("#nav2 h2" ,{
    y:-30,
    opacity:0,
    stagger:0.25
})
.from("#cent1 h1",{
    x:-200,
    opacity:0,
    duration:0.5
})
.from("#cent1 p",{
    x:-200,
    opacity:0,
    duration:0.5,
    delay:-0.2,
})
.from("#cent1 button",{
   scale:0.3,
    opacity:0,
    duration:0.5,
    delay:-0.2,
})
.from("img",{
    scale:0.3,
    x:100,
     opacity:0,
     duration:0.5,
    
 },"-=1")