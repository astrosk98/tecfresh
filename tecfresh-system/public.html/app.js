// Simulación de carga de datos desde el JSON
const data = {
    "categories": ["Sensores", "Automatización", "Equipos Riego", "Iluminación LED"],
    "products": [
        { "name": "Kit TecFresh Hidroponía", "price": "S/ 150.00", "moq": "5 unids" },
        { "name": "Controlador pH Digital", "price": "S/ 89.00", "moq": "10 unids" },
        { "name": "Panel Solar 100W", "price": "S/ 420.00", "moq": "1 unid" }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const categoryList = document.getElementById('category-list');
    const productDisplay = document.getElementById('product-display');

    // Cargar Categorías
    data.categories.forEach(cat => {
        const li = document.createElement('li');
        li.textContent = cat;
        categoryList.appendChild(li);
    });

    // Cargar Productos
    data.products.forEach(prod => {
        const card = `
            <div class="product-card">
                <img src="https://via.placeholder.com/200" alt="${prod.name}">
                <h4>${prod.name}</h4>
                <p><strong>${prod.price}</strong></p>
                <small>MOQ: ${prod.moq}</small>
            </div>
        `;
        productDisplay.innerHTML += card;
    });
});


