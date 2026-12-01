const peliculas = [
    {
        titulo: "Intensamente 2",
        genero: "Animación",
        anio: 2024,
        imagen: "https://tse4.mm.bing.net/th/id/OIF.s5aBDe6vcmcNcpMzzf54Jw?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        calificacion: 6
    },
    {
        titulo: "Deadpool y Wolverine",
        genero: "Acción",
        anio: 2024,
        imagen: "https://tse3.mm.bing.net/th/id/OIP.-pW4RIrSc8j44TtEjciwGAHaK-?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        calificacion: 7
    },
    {
        titulo: "Robot Salvaje",
        genero: "Animación",
        anio: 2024,
        imagen: "https://tse3.mm.bing.net/th/id/OIP.5Q00UdDiMHNC0RCRtRE5PQHaKl?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        calificacion: 6
    },
    {
        titulo: "Doomsday",
        genero: "Accion",
        anio: 2026,
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgy5fk5rK_EewdtBlXzgVuxhQdDVe0MlJqr5Tt3GlzOg&s=10",
        calificacion: 10
    },
    {
        titulo: "Mickey mause",
        genero: "Niños",
        anio: 2006,
        imagen: "https://image.tmdb.org/t/p/original/hwUMUAWj9QRLUKtMITwJwFK6wJz.jpg",
        calificacion: 10
    },
    {
        titulo: "Spiderman",
        genero: "Accion",
        anio: 2026,
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSGur7hFkLHVvuSTJQsgpAgbyQ5XvZd2ETDSnsarsDRA&s",
        calificacion: 9
    }

];

const cartelera = document.getElementById("cartelera");

const tarjetas = peliculas.map(pelicula => {
if(pelicula.calificacion > 6){






    return `
        <article class="pelicula">
            <img src="${pelicula.imagen}" alt="${pelicula.titulo}">

            <h2>${pelicula.titulo}</h2>

            <p>Género: ${pelicula.genero}</p>

            <p>Año: ${pelicula.anio}</p>

            <p><strong>Calificaion: </strong>${pelicula.calificacion}</p>
        </article>
    `;
 }
});


cartelera.innerHTML = tarjetas.join("");