
var urlBase = "https://dragonball-api.com/api/";

function obtenerIdDeURL() {
    var url = window.location.search;
    var parametros = new URLSearchParams(url);
    return parametros.get('id');
}


function consumirAPIPersonaje() {
    var id = obtenerIdDeURL();
    var path = "characters/" + id;
    var endPoint = urlBase + path;

    fetch(endPoint)
        .then(respuesta => respuesta.json())
        .then(personaje => {
            mostrarDetallePersonaje(personaje);
        })
        
}

function mostrarDetallePersonaje(personaje) {
    var contenedor = document.getElementById("detallePersonaje");
    
    var html = "<div class='tarjetaDetalle'>";
    
  
    html += "<div class='seccionPrincipal'>";
    html += "<img src='" + personaje.image + "' alt='" + personaje.name + "' class='imagenGrande'>";
    
    html += "<div class='informacionPrincipal'>";
    html += "<h1>" + personaje.name + "</h1>";
    
    html += "<div class='datos'>";
    html += "<p><strong>Raza:</strong> " + personaje.race + "</p>";
    html += "<p><strong>Género:</strong> " + personaje.gender + "</p>";
    html += "<p><strong>Ki Base:</strong> " + personaje.ki + "</p>";
    html += "<p><strong>Ki Total:</strong> " + personaje.maxKi + "</p>";
    html += "<p><strong>ID:</strong> " + personaje.id + "</p>";
    html += "</div>";
    
    html += "<h2>Descripción</h2>";
    html += "<p>" + personaje.description + "</p>";
    html += "</div>";
    html += "</div>";
    
   
    if (personaje.transformations && personaje.transformations.length > 0) {
        html += "<div class='seccionTransformaciones'>";
        html += "<h2>Transformaciones de " + personaje.name +"</h2>";
        html += "<div class='contenedorTransformaciones'>";
        
        personaje.transformations.forEach(function(transformacion) {
            html += "<div class='tarjetaTransformacion'>";
            html += "<img src='" + transformacion.image + "' alt='" + transformacion.name + "' class='imagenTransformacion'>";
            html += "<h3>" + transformacion.name + "</h3>";
            html += "<p>Ki: " + transformacion.ki + "</p>";
            html += "</div>";
        });
        
        html += "</div>";
        html += "</div>";
    }
    
    html += "</div>";
    
    contenedor.innerHTML = html;
}

consumirAPIPersonaje();