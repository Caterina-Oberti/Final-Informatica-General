
console.log("¡El archivo api-recetas.js se está ejecutando!");

// Función para consultar la API
async function obtenerRecetas() {

    const contenedor = document.getElementById("recetas-api");

    try {
        contenedor.innerHTML = `
            <p class="text-center">
                Cargando recetas...
            </p>
        `;
        const respuesta = await fetch(
            "https://www.themealdb.com/api/json/v1/1/filter.php?c=Vegetarian"
        );
        if (!respuesta.ok) {
            throw new Error("No se pudo conectar con la API");
        }
        const datos = await respuesta.json();
        if (!datos.meals || datos.meals.length === 0) {
            contenedor.innerHTML = `
                <p class="text-center">
                    No hay recetas disponibles en este momento.
                </p>
            `;
            return;
        }
        const recetas = datos.meals.slice(0, 4);
        contenedor.innerHTML = "";
        recetas.forEach(receta => {

            const tarjeta = document.createElement("div");

            tarjeta.classList.add("col-md-6", "col-lg-3");

            tarjeta.innerHTML = `
                <div class="card h-100 shadow-sm">

                    <img
                        src="${receta.strMealThumb}"
                        class="card-img-top"
                        alt="Fotografía de ${receta.strMeal}"
                        loading="lazy"
                    >
                    <div class="card-body text-center">

                        <h5 class="card-title">
                            ${receta.strMeal}
                        </h5>

                        <p class="card-text text-muted">
                            Receta vegetariana
                        </p>

                    </div>

                </div>
            `;
            contenedor.appendChild(tarjeta);
        });
        console.log("Recetas obtenidas correctamente:", recetas);
    } catch (error) {
        console.error("Error al obtener las recetas:", error);

        contenedor.innerHTML = `
            <div class="alert alert-warning text-center">
                No pudimos cargar las recetas en este momento.
                Por favor, intentá nuevamente más tarde.
            </div>
        `;

    }

}
obtenerRecetas();
