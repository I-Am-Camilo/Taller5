
var urlBase = "https://dragonball-api.com/api/";
var personajesJson = null;


function consumirAPI() {
    var path = "characters?page=1&limit=100";
    var endPoint = urlBase + path;

    fetch(endPoint)
        .then(respuesta => respuesta.json())
        .then(data => {
            personajesJson = data;
            var lista = personajesJson.items || personajesJson;
            mostrarPersonajes(lista);
        })
}


function mostrarPersonajes(lista) {
    var contenedor = document.getElementById("contenedorPersonajes");
   

    lista.forEach(personaje => {

        var tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");


        tarjeta.innerHTML =
            "<img src='" + personaje.image + "' alt='" + personaje.name + "' class='imagen'>" +
            "<h2>" + personaje.name + "</h2>" +
            "<p>" + personaje.race + " - " + personaje.gender + "</p>" +
            "<p><strong>Base Ki:</strong> " + "<br>" + personaje.ki + "</p>" +
            "<p><strong>Total Ki:</strong> "+ "<br>" + personaje.maxKi + "</p>" +
            "<p><strong>Afiliación:</strong> " + "<br>"+ personaje.affiliation + "</p>";


        tarjeta.addEventListener("click", function () {
            window.location.href = "html/personaje.html?id=" + personaje.id;
        });

        contenedor.appendChild(tarjeta);
    });
}
consumirAPI();
