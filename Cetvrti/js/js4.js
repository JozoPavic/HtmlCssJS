function down(){
  
  window.scrollTo(0, document.body.scrollHeight/8);
}
function openNav() {
    document.getElementById("myNav").style.height = "100%";
    document.body.classList.toggle("hide");
  }
  
function closeNav() {
  document.getElementById("myNav").style.height = "0%";
  document.body.classList.remove("hide");
}
function moveRight() {
  div9v4.style.scrollBehavior="smooth";
  div9v4.scrollLeft+=468;
  div9v4.style.scrollBehavior="";
}
function moveLeft() {
  div9v4.style.scrollBehavior="smooth";
  div9v4.scrollLeft=div9v4.scrollLeft-468;
  div9v4.style.scrollBehavior="";
}
function moveRight2() {
  div11v11.style.scrollBehavior="smooth";
  div11v11.scrollLeft=div11v11.scrollLeft+468;
  div11v11.style.scrollBehavior="";
}
function moveLeft2() {
  div11v11.style.scrollBehavior="smooth";
  div11v11.scrollLeft=div11v11.scrollLeft-468;
  div11v11.style.scrollBehavior="";
}
let div9v4 = document.querySelector(".div9v4");
let div9v3 = document.querySelector(".div9v3");
let div11v11 = document.querySelector(".div11v11");




let isDown = false; 
let startX; 
let scrollLeft; 


//resetiraj isDown i označi kraj povlačenja
const endSlide=()=>{
     isDown=false;
     div9v4.classList.remove('active');
}

const startSlide=(e)=>{
    isDown=true;
    div9v4.classList.add('active');

    //ovo nam treba za touch
    //startX je horizontalna pozicija miša i ovo koristimo
    //da znamo kako izračunati koliko je korisnik povukao slider
    startX=e.pageX || e.touches[0].pageX;
    
    scrollLeft = div9v4.scrollLeft;
}
//ažuriramo poziciju slidera dok korisnik povlači i ovisi
//o trenutnoj poziciji miša ili touch
const doSlide = (e)=>{
    if(!isDown) return;
    e.preventDefault();
    //opet za touch
    const x = e.pageX || e.touches[0].pageX;//trenutna pozicija
    //brzina pomicanja

    const step = (x-startX)*3;
    div9v4.scrollLeft=scrollLeft - step;
}
const endSlide1=()=>{
  isDown=false;
  div11v11.classList.remove('active');
}

const startSlide1=(e)=>{
 isDown=true;
 div11v11.classList.add('active');

 startX=e.pageX || e.touches[0].pageX;
 
 scrollLeft = div11v11.scrollLeft;
}
const doSlide1 = (e)=>{
 if(!isDown) return;
 e.preventDefault();
 const x = e.pageX || e.touches[0].pageX;

 const step = (x-startX)*3;
 div11v11.scrollLeft=scrollLeft - step;
}
div11v11.addEventListener("mousedown",startSlide1);
div11v11.addEventListener("mouseleave",endSlide1);
div11v11.addEventListener("mouseup",endSlide1);
div11v11.addEventListener("mousemove",doSlide1);
div11v11.addEventListener("mouseenter", () => {
    div11v11.style.cursor="grab";
  });
  
  //touch events
  div11v11.addEventListener("touchstart",startSlide1);
  div11v11.addEventListener("touchend",endSlide1);
  div11v11.addEventListener("touchmove",doSlide1);
  
  //scroll events
  div11v11.addEventListener("wheel", (e)=>{
    div11v11.scrollLeft+=e.deltaY;
  })
//mouse events

  div9v4.addEventListener("mousedown",startSlide);
  div9v4.addEventListener("mouseleave",endSlide);
  div9v4.addEventListener("mouseup",endSlide);
  div9v4.addEventListener("mousemove",doSlide);
  div9v4.addEventListener("mouseenter", () => {
    div9v4.style.cursor="grab";
  });
  //touch events
  div9v4.addEventListener("touchstart",startSlide);
  div9v4.addEventListener("touchend",endSlide);
  div9v4.addEventListener("touchmove",doSlide);
  
  //scroll events
  div9v4.addEventListener("wheel", (e)=>{
    div9v4.scrollLeft+=e.deltaY;
  })
  
  
 
  
