//Klickbefehl zu Light-Modus
const knopf = document.querySelector(".theme-toggle");      // Suche den Knopf und nenne ihn "knopf"
const logo = document.querySelector(".logo img");           // Suche das Logo-Bild und nenne es "logo"
const icon = document.querySelector(".theme-toggle img");   // Suche das Icon im Knopf und nenne es "icon"
const html = document.documentElement;                      // Suche das html-Element und nenne es "html"

knopf.addEventListener("click", function () {               // Wenn jemand auf den Knopf klickt, mache Folgendes:

    if (html.getAttribute("data-theme") === "dark") {       // Wenn der Modus gerade "dark" ist,
        html.setAttribute("data-theme", "light");           // dann stelle ihn auf "light"
        logo.src = "img/logo/logo_E8B8C0.png";              // und nimm das hellrosa Logo
        icon.src = "img/startseite/button_E8B8C0.png";      // und das hellrosa Icon
    } else {                                                // Sonst (also wenn er "light" ist),
        html.setAttribute("data-theme", "dark");            // stelle ihn auf "dark"
        logo.src = "img/logo/logo_520415.png";              // und nimm das dunkelrote Logo
        icon.src = "img/startseite/button_520415.png";      // und das dunkelrote Icon
    }

});
