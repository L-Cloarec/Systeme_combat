console.log("Bouton Discord trouvé :", document.querySelector(".bouton-discord"));
console.log("HTML chargé :", document.readyState);
/* =====================================================
   OUVERTURE ET FERMETURE DE LA FENÊTRE DISCORD
===================================================== */

const boutonDiscord = document.querySelector(".bouton-discord");
const fenetreDiscord = document.getElementById("fenetre-discord");
const boutonFermerDiscord = document.getElementById("fermer-fenetre-discord");

const champWebhookDiscord = document.getElementById("webhook-discord");
const boutonConnexionDiscord = document.getElementById("bouton-connexion-discord");

let connexionDiscordActive = false;

const statutDiscord = document.querySelector(".statut-discord");

/* OUVERTURE DE LA FENÊTRE */

boutonDiscord.addEventListener("click", () => {

    fenetreDiscord.showModal();

});


/* FERMETURE DE LA FENÊTRE */

boutonFermerDiscord.addEventListener("click", () => {

    fenetreDiscord.close();

});


/* =====================================================
   ACTIVATION / DÉSACTIVATION DE DISCORD
===================================================== */

boutonConnexionDiscord.addEventListener("click", () => {

    // Si Discord est actuellement désactivé
    if (!connexionDiscordActive) {

        // Vérification du champ webhook
        if (!champWebhookDiscord.value.trim()) {

            alert("Veuillez renseigner une URL de webhook Discord.");

            return;
        }

        // Activation de Discord
        connexionDiscordActive = true;

        boutonConnexionDiscord.textContent = "Désactiver Discord";

        statutDiscord.textContent = "ON";
        statutDiscord.classList.add("actif");

    }

    // Si Discord est actuellement activé
    else {

        // Désactivation de Discord
        connexionDiscordActive = false;

        boutonConnexionDiscord.textContent = "Activer Discord";

        statutDiscord.textContent = "OFF";
        statutDiscord.classList.remove("actif");

    }

});

/* =====================================================
   ENVOI D'UN MESSAGE SUR DISCORD
===================================================== */

async function envoyerMessageDiscord(message) {

    console.log("Envoi Discord demandé :", message);
    console.log("Discord actif :", connexionDiscordActive);

    // Vérification de l'activation
    if (!connexionDiscordActive) {
        console.log("Envoi annulé : Discord est désactivé.");
        return;
    }

    // Récupération du webhook
    const webhook = champWebhookDiscord.value.trim();

    if (!webhook) {
        console.log("Envoi annulé : webhook vide.");
        return;
    }

    try {

        const reponse = await fetch(webhook, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                content: message

            })

        });

        if (!reponse.ok) {
            const erreur = await reponse.text();

            console.error("Réponse Discord :", reponse.status, erreur);

            throw new Error("Erreur lors de l'envoi sur Discord.");
        }

    }

    catch (erreur) {

        console.error("Erreur Discord :", erreur);

        alert("Impossible d'envoyer le message sur Discord.");

    }

}

/* =====================================================
   TEST DE CONNEXION DISCORD
===================================================== */

const boutonTestDiscord = document.getElementById("bouton-test-discord");

boutonTestDiscord.addEventListener("click", () => {

    console.log("Bouton Test cliqué");
    console.log("Connexion Discord active :", connexionDiscordActive);
    console.log("Webhook renseigné :", champWebhookDiscord.value.trim());

    envoyerMessageDiscord("Connexion Discord réussie !");

});