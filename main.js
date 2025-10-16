var num = 0;

function Escribir() {
    document.getElementById("nume").innerHTML = num;

}
Escribir();

function Sumar() {
    num++;
    Escribir();
}

function Restar() {
    num--;
    Escribir();
}

//parrafo boton cambiar idioma 

var isEsp = true;
var text = ["Material de alta calidad la bolsa de hombro está hecha de material de poliéster de alta calidad", "High-quality material: the shoulder bag is made of high-quality polyester material."]

function Idioma() {
    isEsp = !isEsp;
    Escribirr();
}

function Escribirr() {
    if (isEsp) {
        document.getElementById("demo").innerHTML = text[0];
    }
    else {
        document.getElementById("demo").innerHTML = text[1];
    }

}
Escribirr();


//cambio de imagenes
const imagen = document.getElementById('miImagen');

imagen.src = 'https://img.freepik.com/vector-gratis/fondo-colorido-psicodelico-dibujado-mano_23-2149075812.jpg?semt=ais_hybrid&w=740&q=80';
imagen.alt = 'Nueva descripcion de la imagen';

function CambiarImagenconBoton(link) {
    const imagen = document.getElementById('miImagen');
    imagen.src = link;
    imagen.alt = 'Otra imagen';

}

function direccion(){

    var ncarrito=document.getElementById("nCarrito");
    
    if(ncarrito.style.flexDirection== "column"){
        ncarrito.style.flexDirection="row";
    
    }

    else{
        ncarrito.style.flexDirection="column";
    }
}
