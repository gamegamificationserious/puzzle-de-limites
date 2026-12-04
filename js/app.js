// ==========================================
// PUZZLE DE LÍMITES
// SISTEMA PRINCIPAL DEL JUEGO
// ==========================================


// ==========================================
// PANTALLAS
// ==========================================

const pantallaInicio =
    document.getElementById("inicio");

const pantallaNiveles =
    document.getElementById("niveles");

const pantallaFactorizacion =
    document.getElementById("juegoFactorizacion");


// ==========================================
// BOTONES DEL MENÚ
// ==========================================

const btnJugar =
    document.getElementById("btnJugar");

const btnVolverInicio =
    document.getElementById("btnVolverInicio");

const btnFactorizacion =
    document.getElementById("btnFactorizacion");

const btnRacionalizacion =
    document.getElementById("btnRacionalizacion");

const btnTrigonometrico =
    document.getElementById("btnTrigonometrico");


// ==========================================
// BOTONES DEL JUEGO
// ==========================================

const btnSalirJuego =
    document.getElementById("btnSalirJuego");

const btnComprobar =
    document.getElementById("btnComprobar");

const btnPista =
    document.getElementById("btnPista");

const btnSiguiente =
    document.getElementById("btnSiguiente");


// ==========================================
// ELEMENTOS DEL JUEGO
// ==========================================

const respuesta =
    document.getElementById("respuesta");

const mensaje =
    document.getElementById("mensaje");

const contenedorPista =
    document.getElementById("contenedorPista");

const contadorPregunta =
    document.getElementById("contadorPregunta");

const puntosElemento =
    document.getElementById("puntos");

const barraProgreso =
    document.getElementById("barraProgreso");

const piezas =
    document.querySelectorAll(".pieza");


// ==========================================
// DATOS DEL NIVEL
// ==========================================

const preguntasFactorizacion = [

    {
        pregunta:
            "Calcula el siguiente límite:",

        formula:
            "lim (x² - 4) / (x - 2)<br>x → 2",

        respuesta:
            "4",

        pistas: [

            "Primero sustituye x = 2. ¿Qué indeterminación obtienes?",

            "Factoriza x² - 4 utilizando diferencia de cuadrados.",

            "Recuerda: x² - 4 = (x - 2)(x + 2)."

        ],

        explicacion:
            "Factorizamos x² - 4 = (x - 2)(x + 2). " +
            "Cancelamos (x - 2), obtenemos x + 2 " +
            "y finalmente evaluamos x = 2. " +
            "El resultado es 4."
    },


    {
        pregunta:
            "Calcula el siguiente límite:",

        formula:
            "lim (x² - 9) / (x - 3)<br>x → 3",

        respuesta:
            "6",

        pistas: [

            "Al sustituir directamente aparece 0/0.",

            "Utiliza diferencia de cuadrados.",

            "x² - 9 = (x - 3)(x + 3)."

        ],

        explicacion:
            "Factorizamos x² - 9 = (x - 3)(x + 3). " +
            "Simplificamos x - 3 y queda x + 3. " +
            "Al evaluar x = 3 obtenemos 6."
    },


    {
        pregunta:
            "Calcula el siguiente límite:",

        formula:
            "lim (x² + 5x + 6) / (x + 2)<br>x → -2",

        respuesta:
            "1",

        pistas: [

            "Busca dos números cuyo producto sea 6 " +
            "y cuya suma sea 5.",

            "Factoriza el trinomio.",

            "x² + 5x + 6 = (x + 2)(x + 3)."

        ],

        explicacion:
            "Factorizamos el trinomio como " +
            "(x + 2)(x + 3). " +
            "Cancelamos x + 2 y evaluamos x = -2. " +
            "El resultado es 1."
    },


    {
        pregunta:
            "Calcula el siguiente límite:",

        formula:
            "lim (x² - x - 6) / (x - 3)<br>x → 3",

        respuesta:
            "5",

        pistas: [

            "Busca dos números cuyo producto sea -6 " +
            "y cuya suma sea -1.",

            "Factoriza el trinomio.",

            "x² - x - 6 = (x - 3)(x + 2)."

        ],

        explicacion:
            "Factorizamos como (x - 3)(x + 2). " +
            "Simplificamos x - 3 y queda x + 2. " +
            "Evaluamos x = 3 y obtenemos 5."
    },


    {
        pregunta:
            "Calcula el siguiente límite:",

        formula:
            "lim (x² - 16) / (x - 4)<br>x → 4",

        respuesta:
            "8",

        pistas: [

            "Observa que x² - 16 es una diferencia de cuadrados.",

            "Recuerda la fórmula a² - b² = (a-b)(a+b).",

            "x² - 16 = (x - 4)(x + 4)."

        ],

        explicacion:
            "Factorizamos x² - 16 como " +
            "(x - 4)(x + 4). " +
            "Cancelamos x - 4 y evaluamos x = 4 " +
            "en x + 4. El resultado es 8."
    }

];


// ==========================================
// VARIABLES DEL JUEGO
// ==========================================

const nivelesAdicionales = [
  {
    "title": "Racionalización",
    "questions": [
      {
        "pregunta": "Calcula el siguiente límite:",
        "formula": "lim (√(x + 9) − 3) / x<br>x → 0",
        "respuesta": "1/6",
        "pistas": [
          "Sustituye el valor y busca la indeterminación 0/0.",
          "Multiplica por √(x + 9) + 3.",
          "El producto de conjugados da x. Cancela x y evalúa 1/(√(x + 9) + 3)."
        ],
        "explicacion": "El producto de conjugados da x. Cancela x y evalúa 1/(√(x + 9) + 3)."
      },
      {
        "pregunta": "Calcula el siguiente límite:",
        "formula": "lim (√x − 2) / (x − 4)<br>x → 4",
        "respuesta": "1/4",
        "pistas": [
          "Sustituye el valor y busca la indeterminación 0/0.",
          "Usa el conjugado √x + 2.",
          "El numerador racionalizado es x − 4. El límite es 1/(2 + 2)."
        ],
        "explicacion": "El numerador racionalizado es x − 4. El límite es 1/(2 + 2)."
      },
      {
        "pregunta": "Calcula el siguiente límite:",
        "formula": "lim (√(1 + 2x) − 1) / x<br>x → 0",
        "respuesta": "1",
        "pistas": [
          "Sustituye el valor y busca la indeterminación 0/0.",
          "Usa el conjugado √(1 + 2x) + 1.",
          "El numerador racionalizado es 2x. El límite es 2/(1 + 1)."
        ],
        "explicacion": "El numerador racionalizado es 2x. El límite es 2/(1 + 1)."
      },
      {
        "pregunta": "Calcula el siguiente límite:",
        "formula": "lim (√(x + 5) − 3) / (x − 4)<br>x → 4",
        "respuesta": "1/6",
        "pistas": [
          "Sustituye el valor y busca la indeterminación 0/0.",
          "Usa el conjugado √(x + 5) + 3.",
          "El producto de conjugados da x − 4. El límite es 1/(3 + 3)."
        ],
        "explicacion": "El producto de conjugados da x − 4. El límite es 1/(3 + 3)."
      },
      {
        "pregunta": "Calcula el siguiente límite:",
        "formula": "lim (√(4 + x) − √(4 − x)) / x<br>x → 0",
        "respuesta": "1/2",
        "pistas": [
          "Sustituye el valor y busca la indeterminación 0/0.",
          "Suma las dos raíces para obtener el conjugado.",
          "La diferencia de cuadrados da 2x. El límite es 2/(2 + 2)."
        ],
        "explicacion": "La diferencia de cuadrados da 2x. El límite es 2/(2 + 2)."
      }
    ]
  },
  {
    "title": "Trigonométricos",
    "questions": [
      {
        "pregunta": "Calcula el siguiente límite:",
        "formula": "lim sen(3x) / x<br>x → 0",
        "respuesta": "3",
        "pistas": [
          "Trabaja en radianes. Recuerda que sen(u)/u tiende a 1.",
          "Reescribe la fracción usando 3x como denominador.",
          "3 · sen(3x)/(3x) tiende a 3."
        ],
        "explicacion": "3 · sen(3x)/(3x) tiende a 3."
      },
      {
        "pregunta": "Calcula el siguiente límite:",
        "formula": "lim sen(5x) / sen(2x)<br>x → 0",
        "respuesta": "5/2",
        "pistas": [
          "Trabaja en radianes. Recuerda que sen(u)/u tiende a 1.",
          "Usa el límite notable por separado arriba y abajo.",
          "Multiplica 5/2 por el cociente de sen(5x)/(5x) y sen(2x)/(2x), ambos con límite 1."
        ],
        "explicacion": "Multiplica 5/2 por el cociente de sen(5x)/(5x) y sen(2x)/(2x), ambos con límite 1."
      },
      {
        "pregunta": "Calcula el siguiente límite:",
        "formula": "lim tan(x) / x<br>x → 0",
        "respuesta": "1",
        "pistas": [
          "Trabaja en radianes. Recuerda que sen(u)/u tiende a 1.",
          "Separa la tangente en seno y coseno.",
          "sen(x)/x tiende a 1 y cos(x) tiende a 1."
        ],
        "explicacion": "sen(x)/x tiende a 1 y cos(x) tiende a 1."
      },
      {
        "pregunta": "Calcula el siguiente límite:",
        "formula": "lim (1 − cos(x)) / x²<br>x → 0",
        "respuesta": "1/2",
        "pistas": [
          "Trabaja en radianes. Recuerda que sen(u)/u tiende a 1.",
          "Multiplica por 1 + cos(x).",
          "El numerador se convierte en sen²(x). El límite es 1²/(1 + 1)."
        ],
        "explicacion": "El numerador se convierte en sen²(x). El límite es 1²/(1 + 1)."
      },
      {
        "pregunta": "Calcula el siguiente límite:",
        "formula": "lim x / sen(4x)<br>x → 0",
        "respuesta": "1/4",
        "pistas": [
          "Trabaja en radianes. Recuerda que sen(u)/u tiende a 1.",
          "Usa el recíproco del límite notable.",
          "x/sen(4x) = (1/4) · 4x/sen(4x), que tiende a 1/4."
        ],
        "explicacion": "x/sen(4x) = (1/4) · 4x/sen(4x), que tiende a 1/4."
      }
    ]
  }
];
let preguntasActivas = preguntasFactorizacion;
let preguntaActual = 0;

let puntos = 0;

let pistaActual = 0;


// ==========================================
// CAMBIAR DE PANTALLA
// ==========================================

function mostrarPantalla(pantallaMostrar) {

    const pantallas =
        document.querySelectorAll(".pantalla");

    pantallas.forEach(function (pantalla) {

        pantalla.classList.remove("activa");

    });

    pantallaMostrar.classList.add("activa");
}


// ==========================================
// ABRIR NIVEL DE FACTORIZACIÓN
// ==========================================

btnFactorizacion.addEventListener("click", () => iniciarNivel("Factorización", preguntasFactorizacion));
btnRacionalizacion.addEventListener("click", () => iniciarNivel(nivelesAdicionales[0].title, nivelesAdicionales[0].questions));
btnTrigonometrico.addEventListener("click", () => iniciarNivel(nivelesAdicionales[1].title, nivelesAdicionales[1].questions));

function iniciarNivel(titulo, preguntas) {
    preguntasActivas = preguntas;
    document.getElementById("tituloNivel").textContent = titulo;
    btnSiguiente.textContent = "SIGUIENTE →";
    mostrarPantalla(pantallaFactorizacion);
    preguntaActual = 0;

    puntos = 0;

    pistaActual = 0;

    actualizarPuntos();

    cargarPregunta();

    reiniciarPiezas();

}


// ==========================================
// CARGAR PREGUNTA
// ==========================================

function cargarPregunta() {

    const pregunta =
        preguntasActivas[preguntaActual];


    document.getElementById(
        "tituloPregunta"
    ).textContent = pregunta.pregunta;


    document.getElementById(
        "formulaPregunta"
    ).innerHTML = pregunta.formula;


    contadorPregunta.textContent =
        `Pregunta ${preguntaActual + 1}/${preguntasActivas.length}`;


    barraProgreso.style.width =
        `${((preguntaActual + 1) / preguntasActivas.length) * 100}%`;


    respuesta.value = "";


    mensaje.style.display = "none";

    mensaje.className = "mensaje";

    contenedorPista.style.display = "none";

    contenedorPista.textContent = "";


    btnComprobar.style.display =
        "block";


    btnPista.style.display =
        "block";


    btnSiguiente.style.display =
        "none";


    pistaActual = 0;


    respuesta.focus();

}


// ==========================================
// COMPROBAR RESPUESTA
// ==========================================

btnComprobar.addEventListener(
    "click",
    comprobarRespuesta
);


function comprobarRespuesta() {

    const respuestaUsuario =
        respuesta.value.trim();


    if (respuestaUsuario === "") {

        mostrarMensaje(
            "⚠️ Escribe una respuesta.",
            "incorrecto"
        );

        return;
    }


    const pregunta =
        preguntasActivas[preguntaActual];


    if (
        Math.abs(normalizarRespuesta(respuestaUsuario) - normalizarRespuesta(pregunta.respuesta)) < 0.000001
    ) {

        respuestaCorrecta();

    } else {

        mostrarMensaje(
            "❌ Respuesta incorrecta. " +
            "Revisa tu procedimiento e inténtalo nuevamente.",
            "incorrecto"
        );

    }

}


// ==========================================
// NORMALIZAR RESPUESTA
// ==========================================

function normalizarRespuesta(valor) {
    const formato = valor.trim().replace(/−/g, "-").replace(/,/g, ".");
    const partes = formato.split("/").map(parte => parte.trim());
    if (partes.length > 2 || partes.some(parte => !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(parte))) return NaN;
    const [numerador, denominador = 1] = partes.map(Number);
    return denominador === 0 ? NaN : numerador / denominador;
}


// ==========================================
// RESPUESTA CORRECTA
// ==========================================

function respuestaCorrecta() {

    const puntosGanados =
        calcularPuntos();


    puntos += puntosGanados;


    actualizarPuntos();


    mostrarMensaje(
        `🎉 ¡Correcto! +${puntosGanados} puntos`,
        "correcto"
    );


    desbloquearPieza(
        preguntaActual
    );


    btnComprobar.style.display =
        "none";


    btnPista.style.display =
        "none";


    btnSiguiente.style.display =
        "block";

}


// ==========================================
// CALCULAR PUNTOS
// ==========================================

function calcularPuntos() {

    if (pistaActual === 0) {

        return 100;

    }

    if (pistaActual === 1) {

        return 75;

    }

    if (pistaActual === 2) {

        return 50;

    }

    return 25;

}


// ==========================================
// MOSTRAR MENSAJE
// ==========================================

function mostrarMensaje(
    texto,
    tipo
) {

    mensaje.style.display = "";
    mensaje.textContent = texto;

    mensaje.className =
        `mensaje ${tipo}`;

}


// ==========================================
// PISTAS
// ==========================================

btnPista.addEventListener(
    "click",
    mostrarPista
);


function mostrarPista() {

    const pregunta =
        preguntasActivas[preguntaActual];


    if (
        pistaActual >=
        pregunta.pistas.length
    ) {

        return;

    }


    contenedorPista.style.display =
        "block";


    contenedorPista.textContent =
        `💡 ${pregunta.pistas[pistaActual]}`;


    pistaActual++;

}


// ==========================================
// DESBLOQUEAR PIEZA
// ==========================================

function desbloquearPieza(indice) {

    if (!piezas[indice]) {

        return;

    }


    piezas[indice].classList.remove(
        "bloqueada"
    );


    piezas[indice].classList.add(
        "desbloqueada"
    );


    piezas[indice].textContent = "🧩";

}


// ==========================================
// SIGUIENTE PREGUNTA
// ==========================================

btnSiguiente.addEventListener(
    "click",
    function () {

        if (preguntaActual >= preguntasActivas.length) {
            mostrarPantalla(pantallaNiveles);
            return;
        }

        preguntaActual++;


        if (
            preguntaActual >=
            preguntasActivas.length
        ) {

            finalizarNivel();

            return;

        }


        cargarPregunta();

    }
);


// ==========================================
// FINALIZAR NIVEL
// ==========================================

function finalizarNivel() {
    guardarProgreso(document.getElementById("tituloNivel").textContent, puntos);

    mostrarMensaje(
        `🏆 ¡Nivel completado! ` +
        `Has conseguido ${puntos} puntos.`,
        "correcto"
    );


    btnSiguiente.textContent =
        "VOLVER A NIVELES";

}


// ==========================================
// REINICIAR PIEZAS
// ==========================================

function reiniciarPiezas() {

    piezas.forEach(function (pieza) {

        pieza.classList.remove(
            "desbloqueada"
        );

        pieza.classList.add(
            "bloqueada"
        );

        pieza.textContent = "?";

    });

}


// ==========================================
// ACTUALIZAR PUNTOS
// ==========================================

function actualizarPuntos() {

    puntosElemento.textContent =
        `⭐ ${puntos}`;

}


// ==========================================
// SALIR DEL NIVEL
// ==========================================

btnSalirJuego.addEventListener(
    "click",
    function () {

        mostrarPantalla(
            pantallaNiveles
        );

    }
);


// ==========================================
// VOLVER AL INICIO
// ==========================================

btnVolverInicio.addEventListener(
    "click",
    function () {

        mostrarPantalla(
            pantallaInicio
        );

    }
);


// ==========================================
// MENÚ Y PROGRESO

const pantallaInformacion = document.getElementById('informacion');
const nivelNombres = ['Factorización', 'Racionalización', 'Trigonométricos'];
const claveProgreso = 'puzzle-de-limites-progreso-v1';
let progreso = {};
try {
    progreso = JSON.parse(localStorage.getItem(claveProgreso)) || {};
} catch {}
function guardarProgreso(nivel, puntaje) {
    const registro = progreso[nivel] || { completados: 0, mejor: 0 };
    progreso[nivel] = { completados: registro.completados + 1, mejor: Math.max(registro.mejor, puntaje) };
    try { localStorage.setItem(claveProgreso, JSON.stringify(progreso)); } catch {}
}
function mostrarInformacion(titulo, parrafos) {
    document.getElementById('tituloInformacion').textContent = titulo;
    const contenido = document.getElementById('contenidoInformacion');
    contenido.replaceChildren(...parrafos.map(texto => {
        const parrafo = document.createElement('p');
        parrafo.textContent = texto;
        return parrafo;
    }));
    mostrarPantalla(pantallaInformacion);
}
btnJugar.addEventListener('click', () => mostrarPantalla(pantallaNiveles));
document.getElementById('btnVolverInformacion').addEventListener('click', () => mostrarPantalla(pantallaInicio));
document.getElementById('btnAprender').addEventListener('click', () => mostrarInformacion('Aprender', [
    'Prueba primero la sustitución directa. Si obtienes 0/0, simplifica la expresión antes de volver a sustituir.',
    'Factorización: descompón los polinomios y cancela sus factores comunes.',
    'Racionalización: multiplica por el conjugado para eliminar la diferencia de raíces.',
    'Trigonométricos: usa sen(u)/u → 1 cuando u → 0 en radianes.'
]));
document.getElementById('btnProgreso').addEventListener('click', () => mostrarInformacion('Mi progreso', nivelNombres.map(nivel => {
    const datos = progreso[nivel];
    return datos ? nivel + ' · ' + datos.completados + (datos.completados === 1 ? ' partida' : ' partidas') + ' · Mejor puntaje: ' + datos.mejor : nivel + ' · Por completar';
})));
document.getElementById('btnAcerca').addEventListener('click', () => mostrarInformacion('Acerca del proyecto', [
    'Puzzle de Límites es un juego educativo de cálculo multivariable. Resuelve los cinco ejercicios de cada nivel para completar su rompecabezas.'
]));
respuesta.addEventListener('keydown', evento => {
    if (evento.key === 'Enter' && btnComprobar.style.display !== 'none') comprobarRespuesta();
});
