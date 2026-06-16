document.addEventListener('DOMContentLoaded', () => {
    cargarCategorias();

    document.getElementById('reseta').addEventListener('change', (event) => {
        const categoriaSeleccionada = event.target.value;
        cargarProductos(categoriaSeleccionada);
    })
})

function cargarCategorias() {
    const reseta = document.getElementById('reseta');

    fetch('https://dummyjson.com/recipes/tags')
    .then(respuesta => respuesta.json())
    .then(datos => {

        datos.forEach(categoria => {
            reseta.appendChild(new Option(categoria, categoria));
        });
        cargarProductos(datos[0]);
    })
    .catch(error => console.log('¡Ocurrió un error al momento de cargar los datos!'))
}

function cargarProductos(categoria) {
    const resetas = document.getElementById('resetas');
    fetch(`https://dummyjson.com/recipes/tag/${categoria}`)
    .then(respuesta => respuesta.json())
    .then(productos => {
        resetas.innerHTML = ''
        productos.recipes.forEach(producto => {
        const targetaProducto = document.createElement('div');
        targetaProducto.classList.add('card');
        targetaProducto.innerHTML = `
             <img src="${producto.image}" alt="${producto.name}">
            <div>
                <h3>${producto.name}</h3>
                <h4>Dificultad: ${producto.difficulty}</h4>
            <p><strong>Ingredientes:</strong></p>
            <ul>
                ${producto.ingredients.map(ingrediente => `<li>${ingrediente}</li>`)}
            </ul>
            <p><strong>Instrucciones:</strong></p>
            <ol>
                ${producto.instructions.map(instruccion => `<li>${instruccion}</li>`)}
            </ol>

            <p>Cuisine:${producto.cuisine}</p>
            <p>Calories Per Serving:${producto.caloriesPerServing}</p>
            <p>Cook Time Minutes:${producto.cookTimeMinutes}</p>
            <p>Prep Time Minutes:${producto.prepTimeMinutes}</p>
            <p>Tags: ${producto.tags}</p>
        </div></strong>
    `;

            resetas.appendChild(targetaProducto);
        });

        console.log(productos);
    })
}

