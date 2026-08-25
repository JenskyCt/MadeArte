document.addEventListener("DOMContentLoaded",function(){

/* ===== SECCION 5: CARGAR MAS IMAGENES ===== */

const botonCargarMas=document.getElementById("cargarMas");
const galeria=document.getElementById("galeria");

const imagenesExtra=[
"recursos/imagenes/Producto_4.jpg",
"recursos/imagenes/Producto_1.jpg",
"recursos/imagenes/Producto_5.jpg",
"recursos/imagenes/Producto_3.jpg"
];

let cantidadCargas=0;

if(botonCargarMas && galeria){

botonCargarMas.addEventListener("click",function(){

imagenesExtra.forEach(function(ruta,index){

const item=document.createElement("div");

item.classList.add("galeria-item");

item.innerHTML=`
<img src="${ruta}?v=${cantidadCargas}${index}" alt="Mueble MadeArte">
<a href="#">
<i class="fab fa-instagram"></i>
</a>
`;

galeria.appendChild(item);

});

cantidadCargas++;

});

}


/* ===== EVITAR ENLACES VACIOS INSTAGRAM ===== */

const enlacesInstagram=document.querySelectorAll(".galeria-item a");

enlacesInstagram.forEach(function(enlace){

enlace.addEventListener("click",function(event){

if(enlace.getAttribute("href")==="#"){
event.preventDefault();
}

});

});


/* ===== SECCION 6: CAMBIO DE UBICACION ===== */

const enlacesUbicacion=document.querySelectorAll(".ubicacion-link");
const imagenUbicacion=document.getElementById("imagenUbicacion");


const ubicaciones={
"Quito":"recursos/imagenes/ubicacion3.jpg",
"Ambato":"recursos/imagenes/ubicacion1.webp",
"Cuenca":"recursos/imagenes/ubicacion2.jpg"
};


enlacesUbicacion.forEach(function(enlace){

enlace.addEventListener("click",function(event){

event.preventDefault();

const ciudad=enlace.textContent.trim();


if(imagenUbicacion && ubicaciones[ciudad]){

imagenUbicacion.src=ubicaciones[ciudad];
imagenUbicacion.alt="Ubicación "+ciudad;

}

});

});


});
