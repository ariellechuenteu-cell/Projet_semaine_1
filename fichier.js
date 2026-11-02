function submitForm() {
    document.getElementById("monFormulaire").addEventListener("submit", (event) => {
        event.preventDefault();

        let nom = document.getElementById("nom").value.trim();
        let email = document.getElementById("email").value.trim();
        let telephone = document.getElementById("telephone").value.trim();
        let message = document.getElementById("message").value.trim();

        let msg = document.getElementById("msg");
        let msg1 = document.getElementById("msg1");
        let msg2 = document.getElementById("msg2");
        let msg3 = document.getElementById("msg3");
        let msg4 = document.getElementById("msg4");
        
        //on affiche les anciens messages avant de les revalider
        msg.textContent = "";
        msg1.textContent = "";
        msg2.textContent = "";
        msg3.textContent = "";
        msg4.textContent = "";
        if (nom === "") {
            msg.textContent = "le nom est obligatoire !";
        }
        else if (!email.includes("@") || !email.includes(".")) {
            msg1.textContent = "Entrer un email valide !";
        }
        else if (telephone === "") {
            msg2.textContent = "Numero invalide !";
        }
        else if (message.length < 14) {
            msg3.textContent = "Texte trop court ! (minimum 14 caracteres)";
        }
        else {
            msg4.textContent = "Message envoye !"
        }
    });
}
submitForm();

//header

// Menu hamburger du header

// On récupère l'image du menu hamburger
const menuHamburger = document.querySelector(".menu-hamburger");

// On récupère le menu de navigation
const nav = document.querySelector("header nav");

// On ouvre ou ferme le menu au clic sur le hamburger
menuHamburger.addEventListener("click", () => {
    nav.classList.toggle("mobile-menu");
});

// On ferme le menu lorsqu'on clique sur un lien
const liensNavigation = nav.querySelectorAll("a");

liensNavigation.forEach((lien) => {
    lien.addEventListener("click", () => {
        nav.classList.remove("mobile-menu");
    });
});