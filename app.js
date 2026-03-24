let url = "https://ghibliapi.vercel.app/films";

fetch(url)
    .then(response => response.json())
    .then(data => {
        mostrarPeliculas(data);
    })
    .catch(error => console.log(error));


function mostrarPeliculas(peliculas) {

    let contenedor = document.getElementById("peliculas");

    peliculas.forEach(pelicula => {

        contenedor.innerHTML += `
            <div class="card">
                <img src="${pelicula.image}" alt="${pelicula.title}">

                <div class="card-body">
                    <h5 class="card-title">${pelicula.title}</h5>
                    <p><strong>Director:</strong> ${pelicula.director}</p>
                    <p><strong>Año:</strong> ${pelicula.release_date}</p>
                    <p><strong>Puntuación:</strong> ${pelicula.rt_score}</p>
                </div>
            </div>
        `;
    });
}