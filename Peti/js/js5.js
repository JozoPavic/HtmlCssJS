function openNav() {
    document.getElementById("myNav").style.height = "100%";
    document.body.classList.toggle("hideScroll");
  }
  
  function closeNav() {
    document.getElementById("myNav").style.height = "0%";
    document.body.classList.remove("hideScroll");
  }
  function down(){
    window.scrollTo(0, document.body.scrollHeight/11);
   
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