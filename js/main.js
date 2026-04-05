const cargarCategorias = () => {
    const listaCategorias = document.getElementById('lista-categorias');
    
    categorias.forEach(cat => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="#">${cat}</a>`;
        listaCategorias.appendChild(li);
    });
};

const cargarProductos = () => {
    const contenedor = document.getElementById('contenedor-productos');
    
    productos.forEach(prod => {
        const article = document.createElement('article');
        article.classList.add('product-card');
        
        article.innerHTML = `
            <img src="${prod.imagen}" alt="${prod.nombre}">
            <h3>${prod.nombre}</h3>
            <p>${prod.descripcion}</p>
            <span class="precio">$${prod.precio}</span>
            <button onclick="agregarAlCarrito('${prod.nombre}')">Agregar</button>
        `;
        
        contenedor.appendChild(article);
    });
};

const agregarAlCarrito = (nombre) => {
    alert(`Has seleccionado: ${nombre}`);
};

document.addEventListener('DOMContentLoaded', () => {
    cargarCategorias();
    cargarProductos();
});