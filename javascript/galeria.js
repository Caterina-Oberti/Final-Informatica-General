const { createApp } = Vue;

createApp({

    data() {
        return {
            indice: 0,

            recetas: [
                {
                    nombre: "Tostada francesa",
                    descripcion: "Una dulce opción para empezar tu día. Con un sabor refinadamente dulce y exquisito.",
                    imagen: "./imagenes/tostada-francesa.jpg"
                },
                {
                    nombre: "Omelette",
                    descripcion: "Lleno de sabor para empezar tu día.",
                    imagen: "./imagenes/omelette.jpg"
                },
                {
                    nombre: "Boloñesa",
                    descripcion: "Un platillo italiano lleno de sabor.",
                    imagen: "./imagenes/boloñesa.jpg"
                },
                {
                    nombre: "Sandwich de pollo",
                    descripcion: "Un sandwich gourmet para aquellos que poseen un paladar exquisito y un gran apetito.",
                    imagen: "./imagenes/sandwich-pollo.jpg"
                },
                {
                    nombre: "Ramen",
                    descripcion: "Un clasico japones ahora en casa.",
                    imagen: "./imagenes/ramen.jpg"
                },
                {
                    nombre: "Ensalada Cesar",
                    descripcion: "Una ensalada fresca y fácil de preparar.",
                    imagen: "./imagenes/ensalada-cesar.jpg"
                },
                {
                    nombre: "Limonada de frutos rojos",
                    descripcion: "Una ensalada fresca y fácil de preparar.",
                    imagen: "./imagenes/limonada.jpg"
                },
                {
                    nombre: "Brownies",
                    descripcion: "Un decadente postre chocolatoso que ganara el corazon de todo el que lo pruebe.",
                    imagen: "./imagenes/brownies.jpg"
                }
            ]
        }
    },

    methods: {

        siguiente() {
            this.indice++;

            if (this.indice >= this.recetas.length) {
                this.indice = 0;
            }
        },

        anterior() {
            this.indice--;

            if (this.indice < 0) {
                this.indice = this.recetas.length - 1;
            }
        }

    }

}).mount("#app");