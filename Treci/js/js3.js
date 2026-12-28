let ul=document.getElementById('ull');
let lista2=document.getElementById('lista2');
let control=0;
function openNav() {
  control++;
  if(ul != null && lista2 != null){
    if(control%2==1){ul.style.opacity="1";
    lista2.style.opacity="1";}
    else
      {ul.style.opacity = '0';
      lista2.style.opacity="0";}
  }
  
  }
  function firstBlue() {
    document.body.classList.remove("hide2");
    document.body.classList.remove("hide3");
    document.body.classList.remove("hide4");
    document.body.classList.toggle("hide");
  }
  
  function SecondBlue() {
    document.body.classList.remove("hide");
    document.body.classList.remove("hide3");
    document.body.classList.remove("hide4");
    document.body.classList.toggle("hide2");
  }
  function ThirdBlue() {
    document.body.classList.remove("hide2");
    document.body.classList.remove("hide");
    document.body.classList.remove("hide4");
    document.body.classList.toggle("hide3");
  }
  
  function FourBlue() {
    document.body.classList.remove("hide2");
    document.body.classList.remove("hide3");
    document.body.classList.remove("hide");
    document.body.classList.toggle("hide4");
  }