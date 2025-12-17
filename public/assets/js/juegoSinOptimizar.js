// !patro modulo
(() => {
  "use strict";

  let deck = [];
  const tipos = ["C", "D", "H", "S"];
  const especiales = ["A", "J", "Q", "K"];
  let puntosJugador = 0,
    puntosComputadora = 0;

  const btnPedir = document.querySelector("#btnPedir");
  const btnDetener = document.querySelector("#btnDetener");
  const btnNuevo = document.querySelector("#btnNuevo");
  const divCartasJugador = document.querySelector("#jugador-cartas");
  const divCartasComputadora = document.querySelector("#computadora-cartas");

  const puntosHtml = document.querySelectorAll("small");

  // !Función para crear una baraja
  const crearDeck = () => {
    // Creo las cartas del deck con las C, D, H Y S
    for (let i = 2; i <= 10; i++) {
      for (let tipo of tipos) {
        deck.push(i + tipo);
      }
    }

    // Crear las cartas especiales y agregarlas al deck
    for (let tipo of tipos) {
      for (let esp of especiales) {
        deck.push(esp + tipo);
      }
    }

    // console.log(deck);
    // Necesitamos desorganizar la baraja
    // utilizamos la sintaxis que nos recomienda la documentación de underscore que es _.shuffle();
    deck = _.shuffle(deck);
    // console.log(deck);
  };

  crearDeck();

  // !Función para pedir carta

  const pedirCarta = () => {
    // Si la mano de cartas esta vacia me manda un mensaje de error
    if (deck.length === 0) {
      throw "No hay cartas en el deck";
    }
    // Elimino el ultimo elemento de la mano de cartas
    const carta = deck.pop();

    // console.log(deck);
    // console.log(carta);
    return carta;
  };

  // Probrar si funciona el mendaje de error si no hay
  // for (let i = 0; i < 100; i++) {
  //   pedirCarta();
  // }

  // pedirCarta();

  const valorCarta = (carta) => {
    const valor = carta.substring(0, carta.length - 1);
    // let puntos = 0;

    // valor es un número o no?
    // if (isNaN(valor)) {
    // No es necesario hacer las otras letras pues si entra al if es porque no es un numero si no un caracter especial, entonces con esta condición basta
    //   puntos = valor === "A" ? 11 : 11;
    // } else {
    // lo multiplicamos * 1 para convertirlo a number
    //   puntos = valor * 1;
    // }

    // console.log({ puntos });
    // !como limpiar mas este codigo
    return isNaN(valor) ? (valor === "A" ? 11 : 10) : valor * 1;
  };

  // Logica de la computadora
  // turno de la computadora

  const turnoComputadora = (puntosMinimos) => {
    // puntos minimos son los puntos que saque el jugador
    do {
      // cambiamos el small de los puntos de la computadora
      const carta = pedirCarta();
      puntosComputadora = puntosComputadora + valorCarta(carta);
      puntosHtml[1].innerText = puntosComputadora; // agregamos o cambiamos los puntos del small de la computadora

      // creamos la imagen de la carta de la computadora
      const imgCarta = document.createElement("img");
      imgCarta.classList.add("carta");
      imgCarta.src = `assets/cartas/${carta}.png`;
      divCartasComputadora.append(imgCarta);

      // Si el jugador tiene más de 21 puntos, no hay necesidad de seguir el siclo
      if (puntosMinimos > 21) {
        break;
      }
    } while (puntosComputadora < puntosMinimos && puntosMinimos <= 21);

    // Mensaje de alert del ganador

    setTimeout(() => {
      if (puntosComputadora === puntosMinimos) {
        alert("Nadie gana :(");
      } else if (puntosMinimos > 21) {
        alert("Computadora gana");
      } else if (puntosComputadora > 21) {
        alert("Jugador Gana");
      } else {
        alert("Computadora Gana");
      }
    }, 100);
  };

  // Eventos

  btnPedir.addEventListener("click", () => {
    // cambiamos el small de los puntos del jugador
    const carta = pedirCarta();
    puntosJugador = puntosJugador + valorCarta(carta);
    puntosHtml[0].innerText = puntosJugador; // agregamos o cambiamos los puntos del small del jugador 1

    // creamos la imagen de la carta
    const imgCarta = document.createElement("img");
    imgCarta.classList.add("carta");
    imgCarta.src = `assets/cartas/${carta}.png`;
    divCartasJugador.append(imgCarta);

    // condicionamos el boton dependiendo de la cantidad de puntos dle jugador
    if (puntosJugador > 21) {
      console.warn("Lo siento, perdiste");
      btnPedir.disabled = true; // para deshabilitar el botón
      btnDetener.disabled = true;
      turnoComputadora(puntosJugador);
    } else if (puntosJugador === 21) {
      console.warn("21, genial");
      btnPedir.disabled = true;
      btnDetener.disabled = true;
      turnoComputadora(puntosJugador);
    }
  });

  btnDetener.addEventListener("click", () => {
    btnDetener.disabled = true;
    btnPedir.disabled = true;

    turnoComputadora(puntosJugador);
  });

  btnNuevo.addEventListener("click", () => {
    console.clear();
    deck = [];
    deck = crearDeck();

    puntosJugador = 0;
    puntosComputadora = 0;

    puntosHtml[0].innerText = 0;
    puntosHtml[1].innerText = 0;

    divCartasComputadora.innerHTML = "";
    divCartasJugador.innerHTML = "";

    btnPedir.disabled = false;
    btnDetener.disabled = false;
  });

  // TODO: Borrar
  // turnoComputadora(16);
})();

/*
Tipos de cartas:

2C =  Two of clubs
2D =  Two of Diaminds
2H =  Two of Heards
2S =  Two of Speades
*/
