/* =========================================================
   RÉCUPÉRATION DES ÉLÉMENTS HTML
========================================================= */

const historiqueResultatsJets = document.querySelector(".historique_resultats_jets");
const saisieJet = document.querySelector(".saisie_jet");
const boutonLancerJet = document.querySelector(".bouton_lancer_jet");

/* =========================================================
   AFFICHAGE DES RÉSULTATS
========================================================= */

function afficherResultatJet(contenu) {

    const ligne = document.createElement("div");
    ligne.className = "ligne_resultat_jet";

    ligne.innerHTML = contenu;

    historiqueResultatsJets.appendChild(ligne);

    // Faire défiler automatiquement vers le bas
    historiqueResultatsJets.scrollTop = historiqueResultatsJets.scrollHeight;

}

/* =========================================================
   LANCER DE DÉS
========================================================= */

function lancerDes(nombreDes, facesDes) {

    const resultats = [];

    for (let i = 0; i < nombreDes; i++) {

        const resultat = Math.floor(Math.random() * facesDes) + 1;

        resultats.push(resultat);

    }

    return resultats;
}

/* =========================================================
   INTERPRÉTATION DE L'EXPRESSION
========================================================= */

function interpreterJet(expression) {

    // Supprimer les espaces
    expression = expression.replace(/\s/g, "");

    // Vérifier le format de l'expression
    const correspondance = expression.match(/^(\d*)d(\d+)([+-]\d+)?$/i);

    if (!correspondance) {
        return null;
    }

    // Récupérer les différentes valeurs
    const nombreDes = correspondance[1] === ""
        ? 1
        : Number(correspondance[1]);

    const facesDes = Number(correspondance[2]);

    const bonus = correspondance[3]
        ? Number(correspondance[3])
        : 0;

    // Vérifier les valeurs
    if (
        nombreDes < 1 ||
        facesDes < 2 ||
        !Number.isInteger(nombreDes) ||
        !Number.isInteger(facesDes)
    ) {
        return null;
    }

    // Lancer les dés
    const resultats = lancerDes(nombreDes, facesDes);

    // Calculer le total
    const total = resultats.reduce((somme, resultat) => somme + resultat, 0) + bonus;

    return {
        nombreDes,
        facesDes,
        resultats,
        bonus,
        total
    };

}

/* =========================================================
   FORMATAGE DU RÉSULTAT
========================================================= */

function formaterResultatJet(jet) {

    const detailDes = jet.resultats.join(" + ");

    let resultat = `${jet.nombreDes}d${jet.facesDes} (${detailDes})`;

    if (jet.bonus > 0) {
        resultat += ` + ${jet.bonus}`;
    }

    else if (jet.bonus < 0) {
        resultat += ` - ${Math.abs(jet.bonus)}`;
    }

    resultat += ` = <strong class="total_resultat_jet">${jet.total}</strong>`;

    return resultat;

}

/* =========================================================
   GESTION DES LANCERS MANUELS
========================================================= */

function lancerJetManuel() {

    console.log("Lancer manuel exécuté");

    const expression = saisieJet.value.trim();

    // Vérifier que le champ n'est pas vide
    if (expression === "") {
        return;
    }

    // Interpréter le lancer
    const jet = interpreterJet(expression);

    // Vérifier que l'expression est valide
    if (!jet) {
        afficherResultatJet("Expression invalide : " + expression);
        return;
    }

    // Afficher le résultat
    // Récupérer l'heure actuelle
    const heure = new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit"
    });

    // Construire la ligne du résultat
    const resultat = `
        <span class="heure_resultat_jet">(${heure})</span>
        <strong>MJ</strong>
        <strong class="nom_jet_resultat"> (Jet du MJ) </strong>
        :
        ${formaterResultatJet(jet)}
    `;
    // Afficher le résultat
    afficherResultatJet(resultat);

    // Envoyer le résultat sur Discord
    envoyerMessageDiscord(
        `**MJ (Jet du MJ)** : ${jet.nombreDes}d${jet.facesDes} (${jet.resultats.join(" + ")}) ${jet.bonus >= 0 ? "+" : "-"} ${Math.abs(jet.bonus)} = **${jet.total}**`
    );
    // Vider le champ de saisie
    saisieJet.value = "";

}


/* =========================================================
   LANCERS AUTOMATIQUES DEPUIS LA FEUILLE COMBATTANT
========================================================= */

function lancerJetCombattant(nomJet, bonus, typeJet) {

    const jet = interpreterJet(`1d20${bonus >= 0 ? "+" : ""}${bonus}`);

    if (!jet) return;

    const heure = new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit"
    });

    const nomType = typeJet === "sauvegarde"
        ? "Jet de sauvegarde"
        : typeJet === "caracteristique"
            ? "Caractéristique"
            : "Compétence";

    const resultat = `
        <span class="heure_resultat_jet">(${heure})</span>
        <strong>${nomJet}</strong>
        <strong class="nom_jet_resultat"> (${nomType}) </strong>
        :
        ${formaterResultatJet(jet)}
    `;

    afficherResultatJet(resultat);

    // Envoyer le résultat sur Discord
    envoyerMessageDiscord(
        `**${nomJet} (${nomType})** : ${jet.nombreDes}d${jet.facesDes} (${jet.resultats.join(" + ")}) ${jet.bonus >= 0 ? "+" : "-"} ${Math.abs(jet.bonus)} = **${jet.total}**`
    );

}










// Lancer avec le bouton
boutonLancerJet.addEventListener("click", lancerJetManuel);

// Lancer avec la touche Entrée
saisieJet.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        lancerJetManuel();
    }

});