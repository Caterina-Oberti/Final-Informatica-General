console.log("¡El archivo juego.js se está ejecutando!");
export default {
  name: "JuegoCocina",

  template: `
    <section class="card shadow-sm juego-cocina">
      <div class="card-body">

        <div class="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 class="h4">🍳 ¿Qué ingrediente falta?</h2>
            <p class="text-muted">
              Completa cada receta eligiendo el ingrediente correcto.
            </p>
          </div>
          <span class="badge bg-success">
            {{ preguntaActual + 1 }} / {{ preguntas.length }}
          </span>
        </div>

        <div v-if="!terminado">

          <div class="progress mb-4">
            <div
              class="progress-bar bg-success"
              :style="{ width: progreso + '%' }">
            </div>
          </div>

          <div class="p-3 bg-light rounded mb-3">
            <h5>Receta:</h5>
            <p class="fs-5 mb-0">
              {{ preguntas[preguntaActual].pista }}
            </p>
          </div>

          <p class="fw-bold">
            ¿Cuál es el ingrediente que falta?
          </p>

          <div class="d-grid gap-2">

            <button
              v-for="opcion in preguntas[preguntaActual].opciones"
              :key="opcion"
              class="btn text-start"
              :class="claseOpcion(opcion)"
              :disabled="respuestaElegida !== null"
              @click="elegirRespuesta(opcion)">

              {{ opcion }}

            </button>

          </div>

          <div
            v-if="respuestaElegida !== null"
            class="mt-3">

            <div
              v-if="esCorrecta"
              class="alert alert-success">
              ¡Correcto! 
              {{ preguntas[preguntaActual].explicacion }}
            </div>

            <div
              v-else
              class="alert alert-warning">
              La respuesta correcta era:
              <strong>
                {{ preguntas[preguntaActual].correcta }}
              </strong>
              <br>
              {{ preguntas[preguntaActual].explicacion }}
            </div>

            <button
              class="btn btn-success"
              @click="siguiente">

              {{ preguntaActual === preguntas.length - 1
                ? 'Ver resultado'
                : 'Siguiente receta' }}

            </button>

          </div>

        </div>

        <div v-else class="text-center py-4">

          <div class="display-4 mb-3">
            {{ mensajeResultado.icono }}
          </div>

          <h3>{{ mensajeResultado.titulo }}</h3>

          <p class="text-muted">
            Acertaste {{ puntaje }} de {{ preguntas.length }} preguntas.
          </p>

          <div class="progress mb-3">
            <div
              class="progress-bar bg-success"
              :style="{
                width: (puntaje / preguntas.length * 100) + '%'
              }">
            </div>
          </div>

          <button
            class="btn btn-success"
            @click="reiniciar">
            Jugar de nuevo
          </button>

        </div>

      </div>
    </section>
  `,

  data() {
    return {
      preguntaActual: 0,
      respuestaElegida: null,
      puntaje: 0,
      terminado: false,

      preguntas: [
        {
          pista: "Para preparar una tortilla clásica necesitas huevos, sal y...",
          opciones: [
            "Azúcar",
            "Aceite de oliva",
            "Chocolate"
          ],
          correcta: "Aceite de oliva",
          explicacion: "Se utiliza para cocinar la tortilla en la sartén."
        },
        {
          pista: "Para preparar un pesto tradicional necesitas albahaca, ajo, piñones, queso y...",
          opciones: [
            "Aceite de oliva",
            "Leche",
            "Vinagre"
          ],
          correcta: "Aceite de oliva",
          explicacion: "Ayuda a formar la salsa."
        },
        {
          pista: "Para hacer pan básico se utilizan harina, agua, levadura y...",
          opciones: [
            "Canela",
            "Sal",
            "Mermelada"
          ],
          correcta: "Sal",
          explicacion: "La sal aporta sabor a la masa."
        },
        {
          pista: "El guacamole suele prepararse con palta, lima, cilantro y...",
          opciones: [
            "Tomate",
            "Frutillas",
            "Zanahoria"
          ],
          correcta: "Tomate",
          explicacion: "El tomate picado es habitual en el guacamole."
        },
        {
          pista: "En una limonada clásica se mezclan limón, agua y...",
          opciones: [
            "Harina",
            "Azúcar",
            "Queso rallado"
          ],
          correcta: "Azúcar",
          explicacion: "Se utiliza para endulzar la bebida."
        }
      ]
    };
  },

  computed: {
    progreso() {
      return (
        (this.preguntaActual +
          (this.respuestaElegida !== null ? 1 : 0))
        / this.preguntas.length
      ) * 100;
    },

    esCorrecta() {
      return this.respuestaElegida ===
        this.preguntas[this.preguntaActual].correcta;
    },

    mensajeResultado() {
      if (this.puntaje === this.preguntas.length) {
        return {
          icono: "🏆",
          titulo: "¡Chef experto!"
        };
      }

      if (this.puntaje >= 3) {
        return {
          icono: "👩‍🍳",
          titulo: "¡Muy buen trabajo!"
        };
      }

      return {
        icono: "🥄",
        titulo: "¡A seguir practicando!"
      };
    }
  },

  methods: {
    elegirRespuesta(opcion) {
      if (this.respuestaElegida !== null) return;

      this.respuestaElegida = opcion;

      if (
        opcion === this.preguntas[this.preguntaActual].correcta
      ) {
        this.puntaje++;
      }
    },

    claseOpcion(opcion) {
      if (this.respuestaElegida === null) {
        return "btn-outline-secondary";
      }

      if (
        opcion === this.preguntas[this.preguntaActual].correcta
      ) {
        return "btn-success";
      }

      if (opcion === this.respuestaElegida) {
        return "btn-danger";
      }

      return "btn-outline-secondary";
    },

    siguiente() {
      if (this.preguntaActual < this.preguntas.length - 1) {
        this.preguntaActual++;
        this.respuestaElegida = null;
      } else {
        this.terminado = true;
      }
    },

    reiniciar() {
      this.preguntaActual = 0;
      this.respuestaElegida = null;
      this.puntaje = 0;
      this.terminado = false;
    }
  }
};

