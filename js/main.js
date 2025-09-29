// =============================
// Datos iniciales
// =============================
// Creamos un array de objetos que representan las frutas disponibles.
// Cada fruta tiene un id, un nombre, precio e imagen.
// uso un array de objetos porque facilita filtrar, buscar y mostrar los productos dinamicamente.
let frutas = [
  {id:1, nombre:"arandano", precio:5000, img:"img/arandano.jpg"},
  {id:2, nombre:"banana", precio:1000, img:"img/banana.jpg"},
  {id:3, nombre:"frambuesa", precio:4000, img:"img/frambuesa.png"},
  {id:4, nombre:"frutilla", precio:3000, img:"img/frutilla.jpg"},
  {id:5, nombre:"kiwi", precio:2000, img:"img/kiwi.jpg"},
  {id:6, nombre:"mandarina", precio:800, img:"img/mandarina.jpg"},
  {id:7, nombre:"manzana", precio:1500, img:"img/manzana.jpg"},
  {id:8, nombre:"naranja", precio:9000, img:"img/naranja.jpg"},
  {id:9, nombre:"pera", precio:2500, img:"img/pera.jpg"},
  {id:10, nombre:"anana", precio:3000, img:"img/anana.jpg"},
  {id:11, nombre:"pomelo-amarillo", precio:2000, img:"img/pomelo-amarillo.jpg"},
  {id:12, nombre:"pomelo-rojo", precio:2000, img:"img/pomelo-rojo.jpg"},
  {id:13, nombre:"sandia", precio:6000, img:"img/sandia.jpg"}
];

// Recuperamos el carrito desde localStorage si ya existia.
// Esto permite mantener la información del usuario aunque recargue la pagina.
// Si no existe, inicializamos un array vacio.
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// =============================
// Funcion datos alumno
// =============================
// La funcion imprime los datos del alumno en consola y tambien los muestra en el HTML.
// se usa getElementById para poder manipular el nav y poner el numbre y apellido.
function imprimirDatosAlumno() {
    let alumno = {dni:"44422578", nombre:"Mauricio", apellido:"Solis"};
    console.log(`Alumno: ${alumno.nombre} ${alumno.apellido} - DNI: ${alumno.dni}`);
    document.getElementById("alumno").innerText = alumno.nombre + " " + alumno.apellido;
}

// =============================
// Mostrar productos
// =============================
// Funcion que recibe una lista de frutas y genera su HTML dinamico.
// Cada fruta se muestra con imagen, nombre, precio y un boton para agregar al carrito.
// iteramos con un bucle for una lista para obtener cada objeto y concatenar todos las frutas para luego mostrarlo en la pagina con innerHTML.
function mostrarProductos(lista) {
  let cont = "";
  for (let f of lista) {
    cont += `
      <div class="card-producto">
        <img src="${f.img}" alt="${f.nombre}">
        <h3>${f.nombre}</h3>
        <p>$${f.precio}</p>
        <button onclick="agregarCarrito(${f.id})">Agregar al carrito</button>
      </div>
    `;
  }
  document.getElementById("productos").innerHTML = cont;
}

// =============================
// Filtro
// =============================
// Cada vez que el usuario escribe en el input de busqueda, filtramos las frutas que coinciden.
/*
lo que se hace es escuchar el evento "keyup" con addEventListener para tomar su valor y hacer un filtro de las frutas para ver si se incluye lo    ingresado en el nombre de la fruta y se muestran las frutas segun las que fueron filtradas.
*/
document.getElementById("buscar").addEventListener("keyup", function() {
    let texto = this.value.toLowerCase();
    let filtradas = frutas.filter(f => f.nombre.toLowerCase().includes(texto));
    mostrarProductos(filtradas);
});

// =============================
// Carrito
// =============================
/*
en esta funcion se le hace un find a la lista de frutas para encontrar que fruta coincide por el id en el recibido por parametro, despues se le hace un push al carrito para guardar la fruta y llamamos a 'actualizarCarrito' para guardar los cambios y refrescar la vista.
*/
function agregarCarrito(id) {
    let fruta = frutas.find(f => f.id === id);
    carrito.push(fruta);
    actualizarCarrito();
}

/*
la funcion recibe un indice para hace un splice al carrito y eliminar ese producto. llamamos a 'actualizarCarrito' para guardar los cambios y refrescar la vista.
*/
function eliminarProducto(index) {
    carrito.splice(index,1);
    actualizarCarrito();
}

/*
en esta funcion de usa localStorage para guardar la lista. tabien llamamos a 'mostrarCarrito' para mostrar el carrito actualizado.
*/
function actualizarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

/*
en esta funcion recorremos el carrito para concatenar todos las frutas seleccionadas para luego mostrarlo en la pagina con innerHTML.
tambien hacemos un innerText para actualizar la cantidad de productos que hay en el carrito y se hace la suma de los precios para actualizar el total
tambien se imprime por consola el carrito y el total.
*/
function mostrarCarrito() {
    let cont = "";
    let total = 0;
    carrito.forEach((f,i) => {
        cont += `
        <li class="bloque-item">
          <p>${f.nombre} - $${f.precio}</p>
          <button onclick="eliminarProducto(${i})">Eliminar</button>
        </li>
        `;
        total += f.precio;
    });
    document.getElementById("carrito").innerHTML = cont;
    document.getElementById("contador").innerText = "Carrito: " + carrito.length + " productos";
    document.getElementById("total").innerText = "Total: $" + total;

    // Imprimimos en consola 
    console.log("Carrito actual:", carrito);
    console.log("Total:", total);
}

// =============================
// Vaciar carrito
// =============================
/*
en esta funcion se escucha el evento 'click' para saber cuando se quiere vaciar el carrito actualizando el carrito con una lista vacia y se llama a
'actualizarCarrito' para que no se muestre ninguna fruta y actualizar el localStorage.
*/
document.getElementById("vaciar").addEventListener("click", function() {
    carrito = [];
    actualizarCarrito();
});

// =============================
// Init
// =============================
// Funcion inicial que ejecuta las acciones necesarias al cargar la pagina:
// 1) Imprime datos del alumno
// 2) Muestra todos los productos
// 3) Muestra el carrito guardado
function init() {
    imprimirDatosAlumno();
    mostrarProductos(frutas);
    mostrarCarrito();
}
init();
