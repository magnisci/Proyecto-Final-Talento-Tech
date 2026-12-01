const productos = [
    {
        id: 1,
        categoria: "Héroe",
        nombre: "Guerrera",
        descripcion: "Armadura y espada larga",
        precio: 12000,
        imagen: "imagenes/guerrera.jpg"
    },
    {
        id: 2,
        categoria: "Héroe",
        nombre: "Mago",
        descripcion: "Libro de conjuros y báculo",
        precio: 15000,
        imagen: "imagenes/mago.jpg"
    },
    {
        id: 3,
        categoria: "Héroe",
        nombre: "Exploradora",
        descripcion: "Arco y carcaj con flechas",
        precio: 11000,
        imagen: "imagenes/arquera.jpg"
    },
    {
        id: 4,
        categoria: "Héroe",
        nombre: "Pícaro",
        descripcion: "Dagas y ataque furtivo",
        precio: 10000,
        imagen: "imagenes/picaro.jpg"
    }
];

function cargarProductos() {
    return Promise.resolve(productos);
}
