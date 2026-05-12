//Funciones para la administración del inventario

//Creando inventario inicial
let productos = [
    "Mouse",
    "Teclado",
    "Monitor",
    "Audifonos"
];

//Mostrando inventario
function mostrarInventario(){
    console.log("---------INVENTARIO DISPONIBLE---------");
    for(let i=0; i<productos.length; i++){
        console.log((i+1)+") "+productos[i]);
    }
}

//Agregando el producto
function agregarProducto(producto){
    //Primero evaluar que no exista un producto en la lista
    let bandera = false;
    for(let i=0; i<productos.length; i++){
        if(productos[i].toLowerCase() == producto.toLowerCase()){
            bandera = true;
        }
    }
    if(bandera==false){
        productos.push(producto);
        console.log("Producto agregado correctamente.");
    }
    else{
        console.log("ERROR. El producto ya existe.");
    }
    mostrarInventario();
}

//Eliminando el producto
function eliminarUltimoProducto(){

    productos.pop();
    console.log("Último producto eliminado correctamente.");
    mostrarInventario();
}

//Reemplazando producto
function reemplazarProducto(indice, nuevoProduc){
    //Evaluando que el nuevo producto no exista ya
    let bandera = false;
    for(let i=0; i<productos.length; i++){
        if(productos[i].toLowerCase() == nuevoProduc.toLowerCase()){
            bandera = true;
        }
    }
    if(bandera==false){
        productos.splice(indice, 0, nuevoProduc);
        console.log("Producto reemplazado correctamente.");
    }
    else{
        console.log("ERROR. El producto ya existe.");
    }
    mostrarInventario();
}

//Buscando producto
function buscarProducto(producto){
    let valor = productos.indexOf(producto);
    if(valor!=-1){
        console.log("El producto existe, es el número "+(valor+1)+" de la lista");
    }
    else{
        console.log("ERROR. El producto que busca no existe");
    }
    mostrarInventario();
}

//Ordenar inventario
function ordenarInventario(){
    productos.sort();
    console.log("Inventario reordenado alfabeticamente");
    mostrarInventario();
}

function cantidadInventario(){
    console.log("El inventario cuenta con "+productos.length+" productos.");
    mostrarInventario();
}

function main(productos){
    let opcion_menu = "y";
    let opcion_funcion = 0;
    do{
        console.log("------------PROGRAMA ADMIN DE INVENTARIO---------");
        console.log("BIENVENIDO. Ingresa la operación que deseas hacer");
        opcion_funcion = Number(prompt("OPCIONES\n1) Consultar el inventario, 2) Agrega un producto, 3) Eliminar últmo, 4) Reemplazar producto, 5) Buscar producto, 6) Ordenar inventario, 7) Tamaño del inventario"));
        switch(opcion_funcion){
            case 1:
                mostrarInventario();
                break;
            case 2:
                let producto = prompt("Ingrese el producto que desea agregar");
                agregarProducto(producto);
                break;
            case 3:
                eliminarUltimoProducto();
                break;        
            case 4:
                let indice = Number(prompt("Ingrese el número de la lista que desea cambiar")); 
                let nuevoProduc = prompt("Ingrese el producto nuevo a colocar");
                reemplazarProducto(indice, nuevoProduc);
                break;
            case 5:
                busqueda = prompt("Ingrese el producto que desea buscar");
                buscarProducto(busqueda);
                break;
            case 6:
                ordenarInventario();
                break;
            case 7:
                cantidadInventario();
                break;
            default:
                console.log("ERROR. La opción solicitada no existe.");
        }
        opcion_menu = prompt("Desea realizar otra operación? Y/N");
    }while(opcion_menu=="Y" || opcion_menu=="y");
}

main(productos);