// FUNCION LLAMADA MOSTRAR 
function mostrar(dato){
    switch(dato){
        case 1:
            document.getElementById("EjercicioNo1").style.display = "block";
            document.getElementById("EjercicioNo3").style.display = "none";
            document.getElementById("EjercicioNo4").style.display = "none";
            document.getElementById("EjercicioNo2").style.display = "none";
            document.getElementById("EjercicioNo5").style.display = "none";
            document.getElementById("EjercicioNo6").style.display = "none";
            document.getElementById("EjercicioNo7").style.display = "none";
        break;
        case 2:
            document.getElementById("EjercicioNo2").style.display = "block";
            document.getElementById("EjercicioNo3").style.display = "none";
            document.getElementById("EjercicioNo4").style.display = "none";
            document.getElementById("EjercicioNo1").style.display = "none";
            document.getElementById("EjercicioNo5").style.display = "none";
            document.getElementById("EjercicioNo6").style.display = "none";
            document.getElementById("EjercicioNo7").style.display = "none";
        break;
        case 3:
            document.getElementById("EjercicioNo3").style.display = "block";
            document.getElementById("EjercicioNo1").style.display = "none";
            document.getElementById("EjercicioNo4").style.display = "none";
            document.getElementById("EjercicioNo2").style.display = "none";
            document.getElementById("EjercicioNo5").style.display = "none";
            document.getElementById("EjercicioNo6").style.display = "none";
            document.getElementById("EjercicioNo7").style.display = "none";
        break;
        case 4:
            document.getElementById("EjercicioNo4").style.display = "block";
            document.getElementById("EjercicioNo3").style.display = "none";
            document.getElementById("EjercicioNo1").style.display = "none";
            document.getElementById("EjercicioNo2").style.display = "none";
            document.getElementById("EjercicioNo5").style.display = "none";
            document.getElementById("EjercicioNo6").style.display = "none";
            document.getElementById("EjercicioNo7").style.display = "none";
        break;
        case 5:
            document.getElementById("EjercicioNo5").style.display = "block";
            document.getElementById("EjercicioNo3").style.display = "none";
            document.getElementById("EjercicioNo4").style.display = "none";
            document.getElementById("EjercicioNo2").style.display = "none";
            document.getElementById("EjercicioNo1").style.display = "none";
            document.getElementById("EjercicioNo6").style.display = "none";
            document.getElementById("EjercicioNo7").style.display = "none";
        break;
        case 6:
            document.getElementById("EjercicioNo6").style.display = "block";
            document.getElementById("EjercicioNo3").style.display = "none";
            document.getElementById("EjercicioNo4").style.display = "none";
            document.getElementById("EjercicioNo2").style.display = "none";
            document.getElementById("EjercicioNo5").style.display = "none";
            document.getElementById("EjercicioNo1").style.display = "none";
            document.getElementById("EjercicioNo7").style.display = "none";
        break;
        case 7:
            document.getElementById("EjercicioNo7").style.display = "block";
            document.getElementById("EjercicioNo3").style.display = "none";
            document.getElementById("EjercicioNo4").style.display = "none";
            document.getElementById("EjercicioNo2").style.display = "none";
            document.getElementById("EjercicioNo5").style.display = "none";
            document.getElementById("EjercicioNo1").style.display = "none";
            document.getElementById("EjercicioNo6").style.display = "none";
        break;
    }
}

function EjercicioNo1() {
    // Cuando es un arreglo unidimencional se define de la siguiente manera
    var numeros = ["18", "25", "31", "47", "53"]
    //               0     1     2     3     4
    // Longitud es de 5

    console.log(numeros);

    document.getElementById("resultados").innerHTML += "<br>El primer numero es: " + numeros[0] + "<br>";
    document.getElementById("resultados").innerHTML += "El segundo numero es: " + numeros[1] + "<br>";
    document.getElementById("resultados").innerHTML += "El tercer numero es: " + numeros[2] + "<br>";
    document.getElementById("resultados").innerHTML += "El cuarto numero es: " + numeros[3] + "<br>";
    document.getElementById("resultados").innerHTML += "El quinto numero es: " + numeros[4] + "<br>";
}

function EjercicioNo2() {
    var numeros = ["3", "5", "9", "16", "7", "19", "10", "2", "7", "15"]
    //              0    1    2     3    4     5     6    7    8     9
    // Longitud es de 10

    console.log(numeros);

    var suma = 0;
    var contenido = "";

    //EL CICLO FOR PARA RECORRER LOS 10 ELEMENTOS
    for (var i = 0; i < numeros.length; i++) {
        //Aqui mostramos cada numero en la pantalla
        contenido += "Posicion " + i + ": " + numeros[i] + "<br>";

        //VAMOS SUMANDO CADA VALOR A LA VARIABLE SUMA
        suma += numeros[i];
    }

    //Calculamos la media usando la suma total y la longitud del arreglo
    var media = suma / numeros.length;

    //Mostramos los resultados finales
    contenido += "<hr>";
    contenido += "<strong>Suma total:</strong>" + suma + "<br>";
    contenido += "<strong>La media de los 10 valores es:</strong> " + media;

    //Enviamos todo al contenedor de la pagina
    document.getElementById("resultados").innerHTML = contenido;
}

function EjercicioNo3() {
    //Le pedimos al usuario los datos necesarios que son 2
    let tamano = parseInt(prompt("¿De que tamaño quieres el arreglo?: "));
    let numeroBase = parseInt(prompt("Ha que numero quieres sacarle MULTIPLOS: "));

    //Luego pongo mi arreglo vacio
    let miArreglo = new Array(tamano);

    //llamamos a las funciones
    rellenarMultiplos(miArreglo, numeroBase);
    mostrarResultado(miArreglo);
}

//Logica Operacional
//Aqui transformamos el arreglo vacio en uno con números
function rellenarMultiplos(arreglo, base) {
    for (let i = 0; i < arreglo.length; i++) {
        arreglo[i] = base * (i + 1);
    }
}

//Mostrar en la pantalla 
function mostrarResultado(arreglo) {
    let contenido = "Los multiplos son:<br>";

    for (let i = 0; i < arreglo.length; i++) {
        contenido += "Posicion " + i + ": " + arreglo[i] + "<br>";
    }

    document.getElementById("resultados").innerHTML = contenido;
}

function EjercicioNo4() {
    //Tenemos que definir las variables
    let miArreglo = [10, 25, 10, 45, 10, 60];
    let numeroABuscar = parseInt(prompt("¿Que numero quieres buscar en el arreglo?"));
    let posicionesEncontradas = [];

    //Logica del detective
    function buscarElemento(arreglo, objetivo, resultados) {
        //Hasta donde debe encontrar 'i'
        for (let i = 0; i < arreglo.length; i++) {
            if (arreglo[i] === objetivo) {
                resultados.push(i);
            }
        }
    }

    function mostrarBusqueda(resultados, buscado) {
        let mensaje = "";
        if (resultados.length > 0) {
            mensaje = "El número " + buscado + " se encuentra en la posiciones: " + resultados.join(", ");
        } else {
            mensaje = "El número " + buscado + " No se encontró."
        }
        document.getElementById("resultados").innerHTML = mensaje;
    }

    buscarElemento(miArreglo, numeroABuscar, posicionesEncontradas);
    mostrarBusqueda(posicionesEncontradas, numeroABuscar);
}

function EjercicioNo5() {
    let n = parseInt(prompt("Ingrese porfavor un numero de arreglo, este debe ser IMPAR: "))
    //Verificamos si es impar el numero
    if (n % 2 === 0) {
        document.getElementById("resultados").innerHTML = "Error: El número debe ser impar.";
        return;
    }

    let miArreglo = new Array(n);

    //Logica Operacional
    //Funcion para llenar con numero aleatorios entre 1 y 100
    function generarAleatorios(arreglo) {
        for (let i = 0; i < arreglo.length; i++) {
            arreglo[i] = Math.floor(Math.random() * 100) + 1;
        }
    }

    //Funcion para encontrar el valor del centro
    function obtenerCentro(arreglo) {
        let indiceCentro = Math.floor(arreglo.length / 2);
        return arreglo[indiceCentro];
    }

    //Ejecucion de las partes
    generarAleatorios(miArreglo);
    let centro = obtenerCentro(miArreglo);
    document.getElementById("resultados").innerHTML =
        "Arreglo generado: [" + miArreglo.join(", ") + "]<br>" +
        "<strong>El valor en el centro es:</strong> " + centro;
}

function EjercicioNo6() {
    //DEFINIR VARIABLES Y ESTRUCTURA
    let filas = parseInt(prompt("¿Cuántas filas quieres en tu matriz?"));
    let matriz = new Array(filas);

    // Creamos la estructura multidimensional
    for (let i = 0; i < matriz.length; i++) {
        // Cada fila es un nuevo arreglo de 3 columnas
        matriz[i] = new Array(3);
    }

    //LÓGICA OPERACIONAL (LLENADO Y SUMA)
    function calcularMatriz(datos) {
        for (let i = 0; i < datos.length; i++) {
            // Columna 0: Número aleatorio entre 1 y 10
            datos[i][0] = Math.floor(Math.random() * 10) + 1;
            
            // Columna 1: Otro número aleatorio
            datos[i][1] = Math.floor(Math.random() * 10) + 1;
            
            // Columna 2: La suma de las dos anteriores
            // Sumamos los valores de la columna 0 y la columna 1
            datos[i][2] = datos[i][0] + datos[i][1]; 
        }
    }

    //FINAL (MOSTRAR CON FORMATO)
    function mostrarMatriz(datos) {
        let contenido = "Resultados de la suma:<br><ul>";
        
        for (let i = 0; i < datos.length; i++) {
            // Formato pedido: Número1 + Número2 = Resultado
            contenido += "<li>" + datos[i][0] + " + " + datos[i][1] + " = " + datos[i][2] + "</li>";
        }
        
        contenido += "</ul>";
        document.getElementById("resultados").innerHTML = contenido;
    }

    // EJECUCIÓN
    calcularMatriz(matriz);
    mostrarMatriz(matriz);
}

function EjercicioNo7() {
    //DEFINIR VARIABLES Y SOLICITAR INFORMACIÓN
    // Pedimos al usuario hasta qué número quiere generar las tablas
    let limite = parseInt(prompt("¿Hasta qué número quieres generar las tablas de multiplicar? (Ej: 10)"));
    
    // Creamos la matriz (usamos limite + 1 para que coincida con el número exacto del usuario)
    let matrizTablas = new Array(limite + 1);

    // Inicializamos cada fila como un nuevo arreglo (Matriz bidimensional)
    for (let i = 0; i <= limite; i++) {
        matrizTablas[i] = new Array(limite + 1);
    }

    //LÓGICA OPERACIONAL (CICLOS ANIDADOS)
    // Función interna para calcular los valores
    function calcularValores(matriz) {
        // El primer ciclo 'f' recorre las FILAS (el número de la tabla)
        for (let f = 0; f < matriz.length; f++) {
            // El segundo ciclo 'c' recorre las COLUMNAS (el multiplicador)
            for (let c = 0; c < matriz[f].length; c++) {
                // La celda actual guarda el resultado de multiplicar su fila por su columna
                matriz[f][c] = f * c;
            }
        }
    }

    //FINAL (MOSTRAR EN PANTALLA)
    // Función interna para dibujar la tabla en el HTML
    function dibujarResultado(matriz) {
        let tablaHTML = "<h3>Tablas de Multiplicar del 1 al " + (matriz.length - 1) + "</h3>";
        tablaHTML += "<table border='1' style='border-collapse: collapse; width: 100%; text-align: center;'>";

        // Empezamos desde 1 para evitar la tabla del 0 (si el usuario quiere)
        for (let f = 1; f < matriz.length; f++) {
            tablaHTML += "<tr>"; // Iniciamos una fila
            for (let c = 1; c < matriz[f].length; c++) {
                // Creamos una celda con el formato: F x C = R
                tablaHTML += "<td style='padding: 8px; border: 1px solid #ddd;'>";
                tablaHTML += f + " x " + c + " = <strong>" + matriz[f][c] + "</strong>";
                tablaHTML += "</td>";
            }
            tablaHTML += "</tr>"; // Cerramos la fila
        }

        tablaHTML += "</table>";
        
        // Enviamos todo el bloque al contenedor "resultados"
        document.getElementById("resultados").innerHTML = tablaHTML;
    }

    // EJECUCIÓN DE LAS PARTES
    calcularValores(matrizTablas);
    dibujarResultado(matrizTablas);
}