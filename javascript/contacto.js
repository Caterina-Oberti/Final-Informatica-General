const { createApp } = Vue;

createApp({
  data() {
    return {
      correo: "",
      nombre: "",
      numero: "",
      errorCorreo: "",
      errorNombre: "",
      errorNumero: "",
      mensaje: "",
      mensajeColor: "black"
    };
  },
  methods: {
    validarFormulario() {
      this.errorCorreo = "";
      this.errorNombre = "";
      this.errorNumero = "";
      this.mensaje = "";

      let valido = true;

      const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const regexNombre = /^[a-zA-ZÀ-ÿ\s]{3,40}$/;

      if (this.correo === "") {
        this.errorCorreo = "Ingresa un correo.";
        valido = false;
      } else if (!regexCorreo.test(this.correo)) {
        this.errorCorreo = "Correo inválido.";
        valido = false;
      }

      if (this.nombre === "") {
        this.errorNombre = "Ingresa tu nombre.";
        valido = false;
      } else if (!regexNombre.test(this.nombre)) {
        this.errorNombre = "El nombre solo debe contener letras.";
        valido = false;
      }

      if (this.numero === "") {
        this.errorNumero = "Ingresa tu número.";
        valido = false;
      } else if (this.numero.length < 7 || isNaN(this.numero)) {
        this.errorNumero = "Número inválido.";
        valido = false;
      }

      if (!valido) return;

      this.mensaje = "Datos enviados correctamente";
      this.mensajeColor = "green";

      this.correo = "";
      this.nombre = "";
      this.numero = "";
    }
  }
}).mount("#app");