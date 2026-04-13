//animacion para ocultar y mostrar la barra de navegacion 
let lastScrollTop = 0;
const navbar = document.querySelector(".navbar");

window.addEventListener ('scroll',function(){
    let scrolltop = window.pageYOffset || document.documentElement.scrolltop;

    if(scrolltop > lastScrollTop){
    navbar.style.top ="-100px";

    }
    else{
           navbar.style.top ="0";
    }
    lastScrollTop = scrolltop <= 0 ? 0: scrolltop;


}, false);

//animacion para la informacion de la pagina

const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
links.onclick = function(e){

        links.forEach(l =>{
        l.style.color = "#a0aec0";
        l.style.textShadow = "scale(1)";
        l.style.textShadow = "none";
        
    });

    this.style.transition ="all 0.3s ease";
    this.style.color =  "#00d2ff";
    this.style.transform ="scale(1.2)";
    this.style.textShadow = "0 0 8px rgba(0,210,255,0.6)";

    setTimeout(()=>{
        this.style.transform ="scale(1.1)";
        },200);

    
    };
});







