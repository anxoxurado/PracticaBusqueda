// Datos de productos de reposteria
const productos = [
    { nombre: "Gorditas de nata", categoria: "gorditas", precio: 23, enInventario: true, descripcion: "Gorditas artesanales rellenas de nata fresca." },
    { nombre: "Conchas", categoria: "pan dulce", precio: 15, enInventario: true, descripcion: "Conchas clásicas de vainilla o chocolate." },
    { nombre: "Polvorones", categoria: "pan dulce", precio: 18, enInventario: false, descripcion: "Polvorones crujientes con azúcar glass." },
    { nombre: "Gorditas de azúcar", categoria: "gorditas", precio: 20, enInventario: true, descripcion: "Gorditas dulces con cobertura de azúcar." },
    { nombre: "Cocadas", categoria: "dulces", precio: 25, enInventario: true, descripcion: "Cocadas de coco horneadas." },
    { nombre: "Empanadas de cajeta", categoria: "dulces", precio: 30, enInventario: false, descripcion: "Empanadas rellenas de cajeta." },
    { nombre: "Pan de leche", categoria: "pan dulce", precio: 12, enInventario: true, descripcion: "Pan suave de leche." },
    { nombre: "Glorias", categoria: "dulces", precio: 28, enInventario: true, descripcion: "Glorias de leche quemada y nuez." }
];

const usuarios = [
    { nombre: "admin", password: "admin123", rol: "administrador" },
    { nombre: "Angel Jurado", password: "user123", rol: "usuario" },
    { nombre: "Juan Perez", password: "juanin2024", rol: "usuario" },
    { nombre: "Maria Lopez", password: "maria2024", rol: "usuario" },
    { nombre: "Andrik Rivera", password: "chandrik2024", rol: "usuario" },
    { nombre: "Emmanuel González", password: "emma2024", rol: "usuario" },
    { nombre: "Jesus Jimenez", password: "jesusin2024", rol: "usuario" },
    { nombre: "Sofia Martinez", password: "sofia2024", rol: "usuario" }
];

// 1. Búsqueda simple
function performSimpleSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const results = productos.filter(p => p.nombre.toLowerCase().includes(query));
    displayResults('results', results);
}

// 2. Filtro avanzado
function performAdvancedFilter() {
    const categoria = document.getElementById('categoryFilter').value;
    const minPrecio = parseFloat(document.getElementById('minPrice').value) || 0;
    const maxPrecio = parseFloat(document.getElementById('maxPrice').value) || Infinity;
    const keyword = document.getElementById('keywordFilter').value.toLowerCase();
    const soloInventario = document.getElementById('inStockOnly').checked;

    let filtered = productos.filter(p =>
        (!categoria || p.categoria === categoria) &&
        p.precio >= minPrecio &&
        p.precio <= maxPrecio &&
        (!keyword || p.nombre.toLowerCase().includes(keyword)) &&
        (!soloInventario || p.enInventario)
    );
    displayResults('filteredResults', filtered);
}

// 3. Autocomplete
function showAutocomplete() {
    const query = document.getElementById('nameInput').value.toLowerCase();
    if (query.length < 2) {
        document.getElementById('autocompleteResults').innerHTML = '';
        return;
    }
    const matches = usuarios.filter(u => u.nombre.toLowerCase().includes(query));
    let html = matches.map(u => `<div class="usuarios"><strong>${u.nombre}</strong> - ${u.rol}</div>`).join('');
    document.getElementById('autocompleteResults').innerHTML = html || '<div class="no-results">No hay coincidencias</div>';
}

// Función auxiliar para mostrar resultados
function displayResults(containerId, items) {
    const container = document.getElementById(containerId);
    if (items.length === 0) {
        container.innerHTML = '<div class="no-results">No se encontraron productos.</div>';
        return;
    }
    container.innerHTML = items.map(p =>
        `<div class="product">
                    <h4>${p.nombre}</h4>
                    <p>${p.descripcion}</p>
                    <p class="price">Precio: $${p.precio}</p>
                    <p>${p.enInventario ? 'En inventario' : 'Agotado'}</p>
                </div>`
    ).join('');
}
