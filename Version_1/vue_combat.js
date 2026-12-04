const vueBibliotheque = document.querySelector(".vue_bibliotheque_combattants");
const vueCreation = document.querySelector(".vue_creation_combattant");
const boutonCreer = document.querySelector(".bouton_creer_combattant");
const boutonBibliotheque = document.querySelector(".bouton_zone.secondaire.bibliotheque");
const boutonAnnulerCreation = document.querySelector(".bouton_annuler_creation")
const vueCreationCombattant = document.querySelector(".vue_creation_combattant");
const selectZone = document.querySelector(".vue_creation_combattant .valeur-zone");
const selectSousZone = document.querySelector(".vue_creation_combattant .valeur-sous-zone");
const boutonListeCombattants = document.querySelector(".bouton_liste_combattants");
const boutonModifierCombattant = document.querySelector(".bouton_modifier_combattant");
const vueModificationCombattant = document.querySelector(".vue_modification_combattant");
const boutonValiderModification = document.querySelector(".vue_modification_combattant .bouton_valider_modification");
const boutonAnnulerModification = document.querySelector(".vue_modification_combattant .bouton_annuler_modification");
const vueListeCombattants = document.querySelector(".vue_liste_combattants");
const boutonRetourBibliotheque = document.querySelector(".bouton_retour_bibliotheque");
const boutonValiderCreation = document.querySelector(".bouton_valider_creation");
const champNomCombattant = document.querySelector(".vue_creation_combattant .nom-combattant");
const conteneurListeCombattants = document.querySelector(".conteneur_liste_combattants");

const boutonAjouterCombattant = document.querySelector(".bouton_ajouter_combattant");

const vueFeuilleCombattant = document.querySelector(".vue_feuille_combattant");

/* IDENTITÉ */
const nomCombattantFeuille = document.querySelector(".vue_feuille_combattant .nom-combattant");
const tailleCombattantFeuille = document.querySelector(".vue_feuille_combattant .valeur-taille");
const typeCombattantFeuille = document.querySelector(".vue_feuille_combattant .valeur-type");
const zoneCombattantFeuille = document.querySelector(".vue_feuille_combattant .valeur-zone");
const sousZoneCombattantFeuille = document.querySelector(".vue_feuille_combattant .valeur-sous-zone");
const portraitCombattantFeuille = document.querySelector(".vue_feuille_combattant .portrait_combattant");

/* STATISTIQUES */
const classeArmureFeuille = document.querySelector(".vue_feuille_combattant .classe_armure");
const pointsVieActuelsFeuille = document.querySelector(".vue_feuille_combattant .points_vie_feuille_combattant.actuels");
const pointsVieMaximumFeuille = document.querySelector(".vue_feuille_combattant .points_vie_feuille_combattant.maximale");
const vitessesCombattantFeuille = {
    sol: document.querySelector(".vue_feuille_combattant .vitesse-sol"),
    souterraine: document.querySelector(".vue_feuille_combattant .vitesse-souterraine"),
    escalade: document.querySelector(".vue_feuille_combattant .vitesse-escalade"),
    vol: document.querySelector(".vue_feuille_combattant .vitesse-vol"),
    nage: document.querySelector(".vue_feuille_combattant .vitesse-nage")
};
/* ÉLÉMENTS ASSOCIÉS AUX VITESSES */
const elementsVitessesCombattantFeuille = {
    sol: {
        nom: document.querySelector(".vue_feuille_combattant .vitesse-sol").previousElementSibling,
        unite: document.querySelector(".vue_feuille_combattant .vitesse-sol").nextElementSibling
    },
    souterraine: {
        nom: document.querySelector(".vue_feuille_combattant .vitesse-souterraine").previousElementSibling,
        unite: document.querySelector(".vue_feuille_combattant .vitesse-souterraine").nextElementSibling
    },
    escalade: {
        nom: document.querySelector(".vue_feuille_combattant .vitesse-escalade").previousElementSibling,
        unite: document.querySelector(".vue_feuille_combattant .vitesse-escalade").nextElementSibling
    },
    vol: {
        nom: document.querySelector(".vue_feuille_combattant .vitesse-vol").previousElementSibling,
        unite: document.querySelector(".vue_feuille_combattant .vitesse-vol").nextElementSibling
    },
    nage: {
        nom: document.querySelector(".vue_feuille_combattant .vitesse-nage").previousElementSibling,
        unite: document.querySelector(".vue_feuille_combattant .vitesse-nage").nextElementSibling
    }
};
/* CARACTÉRISTIQUES */
const valeursCaracteristiquesFeuille = document.querySelectorAll(".vue_feuille_combattant .valeur-caracteristique");
const modificateursCaracteristiquesFeuille = document.querySelectorAll(".vue_feuille_combattant .modificateur-caracteristique");

const valeursCaracteristiquesCreation = document.querySelectorAll(".vue_creation_combattant .valeur-caracteristique");
const modificateursCaracteristiquesCreation = document.querySelectorAll(".vue_creation_combattant .modificateur-caracteristique");
// Calcul automatique des modificateurs lors de la création
valeursCaracteristiquesCreation.forEach((champ, index) => {

    champ.addEventListener("input", () => {

        const valeur = Number(champ.value);
        const modificateur = Math.floor((valeur - 10) / 2);

        modificateursCaracteristiquesCreation[index].textContent =
            `(${modificateur >= 0 ? "+" : ""}${modificateur})`;

    });

});

// CARACTÉRISTIQUES - MODIFICATION
const valeursCaracteristiquesModification =
    document.querySelectorAll(".vue_modification_combattant .valeur-caracteristique");
const modificateursCaracteristiquesModification =
    document.querySelectorAll(".vue_modification_combattant .modificateur-caracteristique");

// Calcul automatique des modificateurs lors de la modification
valeursCaracteristiquesModification.forEach((champ, index) => {

    champ.addEventListener("input", () => {

        const valeur = Number(champ.value);
        const modificateur = Math.floor((valeur - 10) / 2);

        modificateursCaracteristiquesModification[index].textContent =
            `(${modificateur >= 0 ? "+" : ""}${modificateur})`;

    });

});

/* INFORMATIONS COMPLÉMENTAIRES */
const informationsCombattantFeuille = document.querySelectorAll(".vue_feuille_combattant .information_combattant .valeur-information");
const informationsCombattantCreation = document.querySelectorAll(".vue_creation_combattant .information_combattant .valeur-information");

/* PASSIFS & AUTRES */
const modelesElementsCombattant = {};

/* CONTENEUR DES COMBATTANTS */
const blocListeCombattantsInitiative =
    document.querySelector(".bloc_liste_combattants_initiative");



boutonCreer.addEventListener("click", () => {
    vueBibliotheque.style.display = "none";
    vueCreation.style.display = "block";
});

boutonBibliotheque.addEventListener("click", () => {
    vueBibliotheque.style.display = "flex";
    vueCreation.style.display = "none";
    vueListeCombattants.style.display = "none";
    vueFeuilleCombattant.style.display = "none";
    vueModificationCombattant.style.display = "none";
});

boutonAnnulerCreation.addEventListener("click", () => {
    vueBibliotheque.style.display = "flex";
    vueCreation.style.display = "none";
});

boutonListeCombattants.addEventListener("click", () => {

    vueBibliotheque.style.display = "none";
    vueCreationCombattant.style.display = "none";
    vueListeCombattants.style.display = "flex";

});

boutonAjouterCombattant.addEventListener("click", () => {

    // Activer le mode ajout à l'initiative
    modeSelectionCombattant = "initiative";

    // Afficher la liste des combattants
    vueBibliotheque.style.display = "none";
    vueCreationCombattant.style.display = "none";
    vueModificationCombattant.style.display = "none";
    vueFeuilleCombattant.style.display = "none";

    vueListeCombattants.style.display = "flex";

});

boutonModifierCombattant.addEventListener("click", () => {

    modeSelectionCombattant = "modification";

    afficherListeCombattants();

    vueBibliotheque.style.display = "none";
    vueListeCombattants.style.display = "flex";

});

boutonRetourBibliotheque.addEventListener("click", () => {

    vueListeCombattants.style.display = "none";
    vueFeuilleCombattant.style.display = "none";
    vueBibliotheque.style.display = "flex";

});


const sousZones = {
    "Krei": [
        "La Garde",
        "La Guilde",
        "Les Moissonneurs"
    ],

    "Etage 1": [
        "Grotte des Cristaux brisés",
        "Cavernes englouties",
        "Fosses rouges",
        "Labyrinthe de basalte",
        "Jardins corrompus"
    ]
};

let combattants = [];

/* =========================================================
   CHARGEMENT DE LA BIBLIOTHÈQUE DES COMBATTANTS
========================================================= */

async function chargerCombattants() {

    try {

        const reponse = await fetch("/api/combattants");

        if (!reponse.ok) {
            throw new Error("Impossible de charger la bibliothèque.");
        }

        const donnees = await reponse.json();

        combattants = donnees.combattants || [];

        console.log("Bibliothèque des combattants chargée :", combattants);

    } catch (erreur) {

        console.error("Erreur lors du chargement des combattants :", erreur);

    }

}

/* =========================================================
   CRÉATION D'UN NOUVEAU COMBATTANT
========================================================= */

function creerNouveauCombattant() {
    return structuredClone(modeleCombattant);
}
/* =========================================================
   RÉCUPÉRATION DES INFORMATIONS DU COMBATTANT
========================================================= */

function recupererDonneesCombattant() {

    const nouveauCombattant = creerNouveauCombattant();

    // IDENTITÉ
    nouveauCombattant.identite.nom = champNomCombattant.value.trim();
    nouveauCombattant.identite.taille = document.querySelector(".vue_creation_combattant .valeur-taille").value;
    nouveauCombattant.identite.type = document.querySelector(".vue_creation_combattant .valeur-type").value;
    nouveauCombattant.identite.zone = selectZone.value;
    nouveauCombattant.identite.sousZone = selectSousZone.value;


    // STATISTIQUES
    nouveauCombattant.statistiques.classeArmure = Number(document.querySelector(".vue_creation_combattant .classe_armure").value);
    nouveauCombattant.statistiques.pointsVie.actuels = Number( document.querySelector(".vue_creation_combattant .points_vie_feuille_combattant.actuels").value);
    nouveauCombattant.statistiques.pointsVie.maximum = Number(document.querySelector(".vue_creation_combattant .points_vie_feuille_combattant.maximale").value);

    // Vitesses
    const vitesseSol = document.querySelector(".vue_creation_combattant .vitesse-sol").value;
    nouveauCombattant.statistiques.vitesse.sol = vitesseSol === "" ? "" : Number(vitesseSol);
    const vitesseSouterraine = document.querySelector(".vue_creation_combattant .vitesse-souterraine").value;
    nouveauCombattant.statistiques.vitesse.souterraine = vitesseSouterraine === "" ? "" : Number(vitesseSouterraine);
    const vitesseEscalade = document.querySelector(".vue_creation_combattant .vitesse-escalade").value;
    nouveauCombattant.statistiques.vitesse.escalade = vitesseEscalade === "" ? "" : Number(vitesseEscalade);
    const vitesseVol = document.querySelector(".vue_creation_combattant .vitesse-vol").value;
    nouveauCombattant.statistiques.vitesse.vol = vitesseVol === "" ? "" : Number(vitesseVol);
    const vitesseNage = document.querySelector(".vue_creation_combattant .vitesse-nage").value;
    nouveauCombattant.statistiques.vitesse.nage = vitesseNage === "" ? "" : Number(vitesseNage);

    // Caractéristiques
    valeursCaracteristiquesCreation.forEach((champ, index) => {
        const nomCaracteristique = champ.previousElementSibling.textContent;
        nouveauCombattant.caracteristiques[nomCaracteristique] = Number(champ.value);
    });

    // Informations complémentaires
    const nomsInformations = ["jetsSauvegarde","competences","vulnerabilites","immunites","sens","langages"];
    informationsCombattantCreation.forEach((champ, index) => {
        nouveauCombattant.informations[nomsInformations[index]] = champ.value;
    });

    // TRAITS PASSIFS, RÉACTIONS, ACTIONS ET CAPACITÉS

    const categoriesElements = [
        "traitsPassifs",
        "reactions",
        "actions",
        "capacitesLegendaires",
        "effetsRegionaux",
        "equipement"
    ];

    categoriesElements.forEach(categorie => {

        const liste = document.querySelector(
            `.vue_creation_combattant .liste_elements_combattant[data-categorie="${categorie}"]`
        );

        const elements = liste.querySelectorAll(".bloc_element_combattant");

        nouveauCombattant[categorie] = Array.from(elements).map(bloc => ({
            nom: bloc.querySelector(".nom_element_combattant").value.trim(),
            description: bloc.querySelector(".description_element_combattant").value.trim()
        }));

    });

    return nouveauCombattant;
}

/* =========================================================
   RÉCUPÉRATION DES MODIFICATIONS D'UN COMBATTANT
========================================================= */

function recupererModificationsCombattant() {

    const combattantModifie = structuredClone(combattantSelectionne);

    // IDENTITÉ
    combattantModifie.identite.nom =
        vueModificationCombattant.querySelector(".nom-combattant").value.trim();

    combattantModifie.identite.taille =
        vueModificationCombattant.querySelector(".valeur-taille").value;

    combattantModifie.identite.type =
        vueModificationCombattant.querySelector(".valeur-type").value;

    combattantModifie.identite.zone =
        vueModificationCombattant.querySelector(".valeur-zone").value;

    combattantModifie.identite.sousZone =
        vueModificationCombattant.querySelector(".valeur-sous-zone").value;


    // STATISTIQUES
    combattantModifie.statistiques.classeArmure =
        Number(vueModificationCombattant.querySelector(".classe_armure").value);

    combattantModifie.statistiques.pointsVie.actuels =
        Number(vueModificationCombattant.querySelector(".points_vie_feuille_combattant.actuels").value);

    combattantModifie.statistiques.pointsVie.maximum =
        Number(vueModificationCombattant.querySelector(".points_vie_feuille_combattant.maximale").value);


    // VITESSES
    const vitesses = combattantModifie.statistiques.vitesse;

    const vitesseSol = vueModificationCombattant.querySelector(".vitesse-sol").value;
    vitesses.sol = vitesseSol === "" ? "" : Number(vitesseSol);

    const vitesseSouterraine = vueModificationCombattant.querySelector(".vitesse-souterraine").value;
    vitesses.souterraine = vitesseSouterraine === "" ? "" : Number(vitesseSouterraine);

    const vitesseEscalade = vueModificationCombattant.querySelector(".vitesse-escalade").value;
    vitesses.escalade = vitesseEscalade === "" ? "" : Number(vitesseEscalade);

    const vitesseVol = vueModificationCombattant.querySelector(".vitesse-vol").value;
    vitesses.vol = vitesseVol === "" ? "" : Number(vitesseVol);

    const vitesseNage = vueModificationCombattant.querySelector(".vitesse-nage").value;
    vitesses.nage = vitesseNage === "" ? "" : Number(vitesseNage);

    // CARACTÉRISTIQUES
    const valeursCaracteristiquesModification =
        vueModificationCombattant.querySelectorAll(".valeur-caracteristique");

    valeursCaracteristiquesModification.forEach(champ => {

        const nomCaracteristique = champ.previousElementSibling.textContent;

        combattantModifie.caracteristiques[nomCaracteristique] =
            Number(champ.value);

    });

    // INFORMATIONS COMPLÉMENTAIRES
    const informationsModification =
        vueModificationCombattant.querySelectorAll(
            ".information_combattant .valeur-information"
        );

    const nomsInformations = [
        "jetsSauvegarde",
        "competences",
        "vulnerabilites",
        "immunites",
        "sens",
        "langages"
    ];

    informationsModification.forEach((champ, index) => {

        combattantModifie.informations[nomsInformations[index]] =
            champ.value;

    });

    // TRAITS PASSIFS, RÉACTIONS, ACTIONS ET CAPACITÉS

    const categoriesElements = [
        "traitsPassifs",
        "reactions",
        "actions",
        "capacitesLegendaires",
        "effetsRegionaux",
        "equipement"
    ];

    categoriesElements.forEach(categorie => {

        const liste = vueModificationCombattant.querySelector(
            `.liste_elements_combattant[data-categorie="${categorie}"]`
        );

        const elements = liste.querySelectorAll(".bloc_element_combattant");

        combattantModifie[categorie] = Array.from(elements).map(bloc => ({

            nom: bloc.querySelector(".nom_element_combattant").value.trim(),

            description: bloc.querySelector(".description_element_combattant").value.trim()

        }));

    });

    return combattantModifie;

}

/* =========================================================
   VALIDATION DE LA MODIFICATION D'UN COMBATTANT
========================================================= */

boutonValiderModification.addEventListener("click", async () => {

    const combattantModifie = recupererModificationsCombattant();

    // Vérifier les informations obligatoires
    if (
        !combattantModifie.identite.nom ||
        !combattantModifie.identite.zone ||
        !combattantModifie.identite.sousZone
    ) {
        alert("Veuillez renseigner le nom, la zone et la sous-zone du combattant.");
        return;
    }

    // Remplacer le combattant existant
    combattants[indexCombattantSelectionne] = combattantModifie;

    // Actualiser le combattant sélectionné
    combattantSelectionne = combattantModifie;

    // Sauvegarder la bibliothèque
    await sauvegarderCombattants();

    // Actualiser la liste
    afficherListeCombattants();

    // Retourner à la bibliothèque
    vueModificationCombattant.style.display = "none";
    vueBibliotheque.style.display = "flex";

    modeSelectionCombattant = "consultation";

});

/* =========================================================
   VALIDATION DE LA CRÉATION D'UN COMBATTANT
========================================================= */

boutonValiderCreation.addEventListener("click", () => {

    const nouveauCombattant = recupererDonneesCombattant();

    // Vérifier les informations obligatoires
    if (
        !nouveauCombattant.identite.nom ||
        !nouveauCombattant.identite.zone ||
        !nouveauCombattant.identite.sousZone
    ) {
        alert("Veuillez renseigner le nom, la zone et la sous-zone du combattant.");
        return;
    }

    // Ajouter le combattant à la bibliothèque
    combattants.push(nouveauCombattant);

    // Sauvegarder la bibliothèque
    sauvegarderCombattants();

    // Actualiser la liste des combattants
    afficherListeCombattants();

    console.log(combattants);

});
/* =========================================================
   AFFICHAGE DE LA LISTE DES COMBATTANTS
========================================================= */

function afficherListeCombattants() {

    // Vider la liste actuelle
    conteneurListeCombattants.innerHTML = "";

    // Parcourir tous les combattants enregistrés
    combattants.forEach((combattant, index) => {

        const zone = combattant.identite.zone;
        const sousZone = combattant.identite.sousZone;

        // Rechercher la zone
        let groupeZone = [...conteneurListeCombattants.children]
            .find(element => element.dataset.zone === zone);

        // Créer la zone si elle n'existe pas
        if (!groupeZone) {

            groupeZone = document.createElement("div");
            groupeZone.className = "groupe_zone_combattants";
            groupeZone.dataset.zone = zone;

            const titreZone = document.createElement("h3");
            titreZone.className = "titre_zone_combattants";
            titreZone.textContent = zone;

            groupeZone.appendChild(titreZone);
            conteneurListeCombattants.appendChild(groupeZone);
        }

        // Rechercher la sous-zone
        let groupeSousZone = [...groupeZone.children]
            .find(element => element.dataset.sousZone === sousZone);

        // Créer la sous-zone si elle n'existe pas
        if (!groupeSousZone) {

            groupeSousZone = document.createElement("div");
            groupeSousZone.className = "groupe_sous_zone_combattants";
            groupeSousZone.dataset.sousZone = sousZone;

            const titreSousZone = document.createElement("h4");
            titreSousZone.className = "titre_sous_zone_combattants";
            titreSousZone.textContent = sousZone;

            const liste = document.createElement("div");
            liste.className = "liste_combattants_sous_zone";

            groupeSousZone.appendChild(titreSousZone);
            groupeSousZone.appendChild(liste);

            groupeZone.appendChild(groupeSousZone);
        }

        // Créer le bouton du combattant
        const boutonCombattant = document.createElement("button");
        boutonCombattant.dataset.index = index;
        boutonCombattant.type = "button";
        boutonCombattant.className = "bouton_combattant_liste";
        boutonCombattant.textContent = combattant.identite.nom;

        groupeSousZone.querySelector(".liste_combattants_sous_zone")
            .appendChild(boutonCombattant);

    });
}
/* =========================================================
   SÉLECTION D'UN COMBATTANT DANS LA LISTE
========================================================= */
let combattantSelectionne = null;
let indexCombattantSelectionne = null;
let modeSelectionCombattant = "consultation";
let combattantsInitiative = [];

conteneurListeCombattants.addEventListener("click", (event) => {

    const bouton = event.target.closest(".bouton_combattant_liste");

    if (!bouton) return;

    const index = Number(bouton.dataset.index);
    indexCombattantSelectionne = index;
    combattantSelectionne = combattants[index];

    if (modeSelectionCombattant === "initiative") {
        ajouterCombattantInitiative(combattantSelectionne);
        return;
    }
    // Si le mode modification est actif
    if (modeSelectionCombattant === "modification") {

        ouvrirModificationCombattant(combattantSelectionne);

        return;
    }

    nomCombattantFeuille.textContent = combattantSelectionne.identite.nom;
    tailleCombattantFeuille.textContent = combattantSelectionne.identite.taille;
    typeCombattantFeuille.textContent = combattantSelectionne.identite.type;
    zoneCombattantFeuille.textContent = combattantSelectionne.identite.zone;
    sousZoneCombattantFeuille.textContent = combattantSelectionne.identite.sousZone;
    classeArmureFeuille.value = combattantSelectionne.statistiques.classeArmure;
    pointsVieActuelsFeuille.value = combattantSelectionne.statistiques.pointsVie.actuels;
    pointsVieMaximumFeuille.value = combattantSelectionne.statistiques.pointsVie.maximum;
    vitessesCombattantFeuille.sol.value = combattantSelectionne.statistiques.vitesse.sol;
    vitessesCombattantFeuille.souterraine.value = combattantSelectionne.statistiques.vitesse.souterraine;
    vitessesCombattantFeuille.escalade.value = combattantSelectionne.statistiques.vitesse.escalade;
    vitessesCombattantFeuille.vol.value = combattantSelectionne.statistiques.vitesse.vol;
    vitessesCombattantFeuille.nage.value = combattantSelectionne.statistiques.vitesse.nage;

    // Affichage conditionnel des vitesses
    Object.keys(vitessesCombattantFeuille).forEach((vitesse) => {

        const renseignee = combattantSelectionne.statistiques.vitesse[vitesse] !== "";

        const affichage = renseignee ? "" : "none";

        vitessesCombattantFeuille[vitesse].style.display = affichage;
        elementsVitessesCombattantFeuille[vitesse].nom.style.display = affichage;
        elementsVitessesCombattantFeuille[vitesse].unite.style.display = affichage;

    });

    // Affichage des caractéristiques
    valeursCaracteristiquesFeuille.forEach((champ, index) => {

        const nomCaracteristique = champ.previousElementSibling.textContent;

        const valeur = combattantSelectionne.caracteristiques[nomCaracteristique];

        champ.value = valeur;

        const modificateur = Math.floor((valeur - 10) / 2);

        modificateursCaracteristiquesFeuille[index].textContent =
            `(${modificateur >= 0 ? "+" : ""}${modificateur})`;

    });

    // Affichage des informations complémentaires
    const nomsInformations = [
        "jetsSauvegarde",
        "competences",
        "vulnerabilites",
        "immunites",
        "sens",
        "langages"
    ];

    informationsCombattantFeuille.forEach((champ, index) => {
        champ.textContent = combattantSelectionne.informations[nomsInformations[index]];
    });

    // Transformation des jets en éléments interactifs
    document.querySelectorAll("[data-jets-interactifs]").forEach(element => {

        convertirJetsInteractifs(element);

    });

    // Affichage des traits, réactions, actions et capacités
    const categoriesElements = [
        "traitsPassifs",
        "reactions",
        "actions",
        "capacitesLegendaires",
        "effetsRegionaux",
        "equipement"
    ];

    categoriesElements.forEach(categorie => {

        const titre = vueFeuilleCombattant.querySelector(
            `.titre_section_combattant[data-categorie="${categorie}"]`
        );

        const elements = [];

        let element = titre.nextElementSibling;

        while (element && !element.classList.contains("titre_section_combattant")) {

            if (element.classList.contains("bloc_element_combattant")) {
                elements.push(element);
            }

            element = element.nextElementSibling;

        }

        // Enregistrer un modèle HTML pour la catégorie
        if (!modelesElementsCombattant[categorie] && elements.length > 0) {

            modelesElementsCombattant[categorie] = elements[0].cloneNode(true);

        }

        // Supprimer les anciens éléments affichés
        elements.forEach(element => {
            element.remove();
        });

        // Récupérer les données de la catégorie
        const donnees = combattantSelectionne[categorie] || [];

        // Recréer les éléments du combattant sélectionné
        let dernierElement = titre;

        donnees.forEach(donnee => {

            const nouveauBloc = modelesElementsCombattant[categorie].cloneNode(true);

            nouveauBloc.querySelector(".nom_element_combattant").textContent = donnee.nom;

            nouveauBloc.querySelector(".description_element_combattant").textContent = donnee.description;
            
            mettreEnSurbrillanceJetsSauvegarde(
                nouveauBloc.querySelector(".description_element_combattant")
            );

            mettreEnSurbrillanceJetsAttaque(
                nouveauBloc.querySelector(".description_element_combattant")
            );

            mettreEnSurbrillanceJetsDegats(
                nouveauBloc.querySelector(".description_element_combattant")
            );

            dernierElement.insertAdjacentElement("afterend", nouveauBloc);

            dernierElement = nouveauBloc;

        });
    });

    vueListeCombattants.style.display = "none";
    vueFeuilleCombattant.style.display = "block";

});


function ajouterCombattantInitiative(combattant) {

    // Créer une copie indépendante du combattant
    const nouvelleInstance = structuredClone(combattant);

    // Compter les combattants portant déjà ce nom
    const nombreExistants = combattantsInitiative.filter(
        element => element.identite.nom === combattant.identite.nom
    ).length;

    // Attribuer un numéro à cette instance
    nouvelleInstance.numeroInstance = nombreExistants + 1;

    // Ajouter le combattant à la rencontre
    combattantsInitiative.push(nouvelleInstance);

    // Actualiser l'affichage des combattants
    afficherCombattantsInitiative();

    // Fermer la liste des combattants
    vueListeCombattants.style.display = "none";

    // Réinitialiser le mode de sélection
    modeSelectionCombattant = "consultation";
}

function afficherCombattantsInitiative() {

    // Vider la liste actuelle
    blocListeCombattantsInitiative.innerHTML = "";

    // Parcourir les combattants de la rencontre
    combattantsInitiative.forEach(combattant => {

        const bloc = document.createElement("div");
        bloc.className = "bloc_combattant_initiative";
    
        const contenu = document.createElement("div");
        contenu.className = "contenu_combattant_initiative";

        const initiative = document.createElement("div");
        initiative.className = "initiative_combattant";
        initiative.textContent = "—";

        const commandes = document.createElement("div");
        commandes.className = "commandes_combattant_initiative";

        const actions = document.createElement("div");
        actions.className = "actions_combattant_initiative";
    
        const boutonOuvrirFiche = document.createElement("button");
        boutonOuvrirFiche.type = "button";
        boutonOuvrirFiche.className = "bouton_ouvrir_fiche_combattant";
        boutonOuvrirFiche.textContent = "+";
        boutonOuvrirFiche.title = "Ouvrir la fiche du combattant";

        actions.appendChild(boutonOuvrirFiche);

        // Nom du combattant
        const nom = document.createElement("div");
        nom.className = "nom_combattant_initiative";
        nom.textContent =
            `${combattant.identite.nom} ${combattant.numeroInstance}`;

        // Barre de vie
        const barrePointsVie = document.createElement("div");
        barrePointsVie.className = "barre_pv_combattant_initiative";
        barrePointsVie.title = `${combattant.statistiques.pointsVie.actuels} / ${combattant.statistiques.pointsVie.maximum} PV`;

        // Remplissage de la barre
        const remplissagePointsVie = document.createElement("div");
        remplissagePointsVie.className = "remplissage_pv_combattant_initiative";

        const pourcentagePV =
            combattant.statistiques.pointsVie.maximum > 0
                ? (combattant.statistiques.pointsVie.actuels / combattant.statistiques.pointsVie.maximum) * 100
                : 0;

        remplissagePointsVie.style.width =
            `${Math.max(0, Math.min(100, pourcentagePV))}%`;

        barrePointsVie.appendChild(remplissagePointsVie);

        // Classe d'armure
        const classeArmure = document.createElement("div");
        classeArmure.className = "ca_combattant_initiative";
        classeArmure.textContent =
            combattant.statistiques.classeArmure;

        const informations = document.createElement("div");
        informations.className = "informations_combattant_initiative";

        informations.appendChild(nom);
        informations.appendChild(barrePointsVie);

        contenu.appendChild(informations);
        contenu.appendChild(classeArmure);

        bloc.appendChild(initiative);
        bloc.appendChild(commandes);
        bloc.appendChild(contenu);
        bloc.appendChild(actions);

        blocListeCombattantsInitiative.appendChild(bloc);

    });

}

/* =========================================================
   OUVERTURE DU FORMULAIRE DE MODIFICATION
========================================================= */

function ouvrirModificationCombattant(combattant) {

    vueListeCombattants.style.display = "none";

    vueModificationCombattant.style.display = "block";

    // IDENTITÉ
    vueModificationCombattant.querySelector(".nom-combattant").value =
        combattant.identite.nom;

    vueModificationCombattant.querySelector(".valeur-taille").value =
        combattant.identite.taille;

    vueModificationCombattant.querySelector(".valeur-type").value =
        combattant.identite.type;


    // STATISTIQUES
    vueModificationCombattant.querySelector(".classe_armure").value =
        combattant.statistiques.classeArmure;

    vueModificationCombattant.querySelector(".points_vie_feuille_combattant.actuels").value =
        combattant.statistiques.pointsVie.actuels;

    vueModificationCombattant.querySelector(".points_vie_feuille_combattant.maximale").value =
        combattant.statistiques.pointsVie.maximum;


    // VITESSES
    const vitesses = combattant.statistiques.vitesse;

    vueModificationCombattant.querySelector(".vitesse-sol").value = vitesses.sol;
    vueModificationCombattant.querySelector(".vitesse-souterraine").value = vitesses.souterraine;
    vueModificationCombattant.querySelector(".vitesse-escalade").value = vitesses.escalade;
    vueModificationCombattant.querySelector(".vitesse-vol").value = vitesses.vol;
    vueModificationCombattant.querySelector(".vitesse-nage").value = vitesses.nage;

    // CARACTÉRISTIQUES
    const valeursCaracteristiquesModification =
        vueModificationCombattant.querySelectorAll(".valeur-caracteristique");

    const modificateursCaracteristiquesModification =
        vueModificationCombattant.querySelectorAll(".modificateur-caracteristique");

    valeursCaracteristiquesModification.forEach((champ, index) => {

        const nomCaracteristique = champ.previousElementSibling.textContent;

        const valeur = combattant.caracteristiques[nomCaracteristique];

        champ.value = valeur;

        const modificateur = Math.floor((valeur - 10) / 2);

        modificateursCaracteristiquesModification[index].textContent =
            `(${modificateur >= 0 ? "+" : ""}${modificateur})`;

    });

    // INFORMATIONS COMPLÉMENTAIRES
    const informationsModification =
        vueModificationCombattant.querySelectorAll(
            ".information_combattant .valeur-information"
        );

    const nomsInformations = [
        "jetsSauvegarde",
        "competences",
        "vulnerabilites",
        "immunites",
        "sens",
        "langages"
    ];

    informationsModification.forEach((champ, index) => {

        champ.value = combattant.informations[nomsInformations[index]];

    });

    // ZONE ET SOUS-ZONE
    const selectZoneModification =
        vueModificationCombattant.querySelector(".valeur-zone");

    const selectSousZoneModification =
        vueModificationCombattant.querySelector(".valeur-sous-zone");

    // Sélectionner la zone
    selectZoneModification.value = combattant.identite.zone;

    // Réinitialiser les sous-zones
    selectSousZoneModification.innerHTML = "";

    // Ajouter les sous-zones correspondant à la zone
    sousZones[combattant.identite.zone].forEach(nomSousZone => {

        const option = document.createElement("option");

        option.value = nomSousZone;
        option.textContent = nomSousZone;

        selectSousZoneModification.appendChild(option);

    });

    // Sélectionner la sous-zone du combattant
    selectSousZoneModification.value = combattant.identite.sousZone;

    // Activer le menu
    selectSousZoneModification.disabled = false;

    // TRAITS PASSIFS, RÉACTIONS, ACTIONS ET CAPACITÉS

    const categoriesElements = [
        "traitsPassifs",
        "reactions",
        "actions",
        "capacitesLegendaires",
        "effetsRegionaux",
        "equipement"
    ];

    categoriesElements.forEach(categorie => {

        const liste = vueModificationCombattant.querySelector(
            `.liste_elements_combattant[data-categorie="${categorie}"]`
        );

        // Vider la liste actuelle
        liste.innerHTML = "";

        // Récupérer les éléments enregistrés
        const elements = combattant[categorie] || [];

        elements.forEach(element => {

            const nouveauBloc = document.createElement("div");
            nouveauBloc.className = "bloc_element_combattant";

            const nouveauNom = document.createElement("input");
            nouveauNom.type = "text";
            nouveauNom.className = "nom_element_combattant";
            nouveauNom.placeholder = liste.dataset.nomPlaceholder;
            nouveauNom.value = element.nom;

            const nouvelleDescription = document.createElement("textarea");
            nouvelleDescription.className = "description_element_combattant";
            nouvelleDescription.placeholder = liste.dataset.descriptionPlaceholder;
            nouvelleDescription.value = element.description;

            const boutonSupprimer = document.createElement("button");
            boutonSupprimer.type = "button";
            boutonSupprimer.className = "bouton_supprimer_element";
            boutonSupprimer.textContent = "−";

            nouveauBloc.appendChild(nouveauNom);
            nouveauBloc.appendChild(nouvelleDescription);
            nouveauBloc.appendChild(boutonSupprimer);

            liste.appendChild(nouveauBloc);

        });

    });
}

/* =========================================================
   ANNULATION DE LA MODIFICATION
========================================================= */

boutonAnnulerModification.addEventListener("click", () => {

    vueModificationCombattant.style.display = "none";

    vueBibliotheque.style.display = "flex";

    modeSelectionCombattant = "consultation";

});







selectZone.addEventListener("change", () => {

    // Vider les anciennes options
    selectSousZone.innerHTML = "";

    // Ajouter l'option par défaut
    const optionDefaut = document.createElement("option");
    optionDefaut.value = "";
    optionDefaut.textContent = "Sous-zone";
    optionDefaut.selected = true;
    optionDefaut.disabled = true;

    selectSousZone.appendChild(optionDefaut);

    // Récupérer les sous-zones correspondant à la zone choisie
    const choix = sousZones[selectZone.value];

    // Ajouter les nouvelles options
    choix.forEach((nomSousZone) => {

        const option = document.createElement("option");
        option.value = nomSousZone;
        option.textContent = nomSousZone;

        selectSousZone.appendChild(option);

    });

    // Activer le menu
    selectSousZone.disabled = false;

});











/* =========================================================
   AJOUT ET SUPPRESSION DES ÉLÉMENTS DU COMBATTANT
========================================================= */

document.addEventListener("click", (event) => {

    if (
        !event.target.closest(".vue_creation_combattant") &&
        !event.target.closest(".vue_modification_combattant")
    ) {
        return;
    }

    // AJOUTER UN ÉLÉMENT
    if (event.target.closest(".bouton_ajouter_element")) {

        const zone = event.target.closest(".zone_elements_combattant");
        const liste = zone.querySelector(".liste_elements_combattant");

        // Créer un nouveau bloc
        const nouveauBloc = document.createElement("div");
        nouveauBloc.className = "bloc_element_combattant";

        // Créer le champ du nom
        const nouveauNom = document.createElement("input");
        nouveauNom.type = "text";
        nouveauNom.className = "nom_element_combattant";
        nouveauNom.placeholder = liste.dataset.nomPlaceholder;

        // Créer le champ de description
        const nouvelleDescription = document.createElement("textarea");
        nouvelleDescription.className = "description_element_combattant";
        nouvelleDescription.placeholder = liste.dataset.descriptionPlaceholder;

        // Créer le bouton de suppression
        const boutonSupprimer = document.createElement("button");
        boutonSupprimer.type = "button";
        boutonSupprimer.className = "bouton_supprimer_element";
        boutonSupprimer.textContent = "−";

        // Assembler le nouveau bloc
        nouveauBloc.appendChild(nouveauNom);
        nouveauBloc.appendChild(nouvelleDescription);
        nouveauBloc.appendChild(boutonSupprimer);

        // Ajouter le bloc à la liste
        liste.appendChild(nouveauBloc);
    }

    // SUPPRIMER UN ÉLÉMENT
    if (event.target.closest(".bouton_supprimer_element")) {

        const bloc = event.target.closest(".bloc_element_combattant");

        bloc.remove();
    }

});

/* =========================================================
   MISE EN SURBRILLANCE DES JETS DE SAUVEGARDE
========================================================= */

function mettreEnSurbrillanceJetsSauvegarde(element) {

    const expression = /\b(FOR|DEX|CON|INT|SAG|CHA)\s+DD\s+\d+\b/g;

    element.innerHTML = element.innerHTML.replace(
        expression,
        '<span class="jet-sauvegarde">$&</span>'
    );

}
/* =========================================================
   MISE EN SURBRILLANCE DES JETS D'ATTAQUE
========================================================= */

function mettreEnSurbrillanceJetsAttaque(element) {

    const expression = /\b(?:1d20|d20)(?:[+-]\d+)?\b/gi;

    element.innerHTML = element.innerHTML.replace(
        expression,
        '<span class="jet-attaque jet-description-interactif" data-type-jet="attaque">$&</span>'
    );

}
/* =========================================================
   MISE EN SURBRILLANCE DES JETS DE DÉGÂTS
========================================================= */

function mettreEnSurbrillanceJetsDegats(element) {

    const expression = /\b\d*d(?:4|6|8|10|12)(?:[+-]\d+)?\b/gi;

    element.innerHTML = element.innerHTML.replace(
        expression,
        '<span class="jet-degats jet-description-interactif" data-type-jet="degats">$&</span>'
    );

}

/* =========================================================
   JETS INTERACTIFS - FEUILLE DU COMBATTANT
========================================================= */

function convertirJetsInteractifs(elementClique) {

    const typeJet = elementClique.dataset.jetsInteractifs;
    const texteJet = elementClique.textContent;
    const listeJets = texteJet.split(",");
    const jets = listeJets.map(jet => jet.trim());

    const jetsParElement = jets.map(jet => {

        const correspondance = jet.match(/^(.+?)\s*([+-]\d+)$/);

        if (!correspondance) return null;

        return {
            nom: correspondance[1].trim(),
            bonus: Number(correspondance[2])
        };

    });

    elementClique.innerHTML = jetsParElement
        .filter(jet => jet !== null)
        .map(jet => {

            return `<span class="jet-interactif"
                        data-nom-jet="${jet.nom}"
                        data-bonus-jet="${jet.bonus}"
                        data-type-jet="${typeJet}">
                        ${jet.nom} ${jet.bonus >= 0 ? "+" : ""}${jet.bonus}
                    </span>`;

        })
        .join(", ");

}

/* =========================================================
   LANCEMENT DES JETS INTERACTIFS
========================================================= */

vueFeuilleCombattant.addEventListener("click", (event) => {

    const jetClique = event.target.closest(".jet-interactif");

    if (!jetClique) return;

    const nomJet = jetClique.dataset.nomJet;
    const bonusJet = Number(jetClique.dataset.bonusJet);
    const typeJet = jetClique.dataset.typeJet;

    lancerJetCombattant(nomJet, bonusJet, typeJet);

});

/* =========================================================
   LANCEMENT DES JETS DEPUIS LES DESCRIPTIONS
========================================================= */

vueFeuilleCombattant.addEventListener("click", (event) => {

    const jetClique = event.target.closest(".jet-description-interactif");

    if (!jetClique) return;

    const expression = jetClique.textContent.trim();
    const typeJet = jetClique.dataset.typeJet;

    const jet = interpreterJet(expression);

    if (!jet) return;

    const heure = new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit"
    });

    const nomCombattant = combattantSelectionne.identite.nom;

    const nomType = typeJet === "attaque"
        ? "Attaque"
        : "Dégâts";

    const resultat = `
        <span class="heure_resultat_jet">(${heure})</span>
        <strong>${nomCombattant}</strong>
        <strong class="nom_jet_resultat"> (${nomType}) </strong>
        :
        ${formaterResultatJet(jet)}
    `;

    afficherResultatJet(resultat);

});



/* =========================================================
   INITIALISATION DE LA BIBLIOTHÈQUE DES COMBATTANTS
========================================================= */

chargerCombattants().then(() => {

    afficherListeCombattants();

});

/* =========================================================
   SAUVEGARDE DE LA BIBLIOTHÈQUE DES COMBATTANTS
========================================================= */

async function sauvegarderCombattants() {

    try {

        const reponse = await fetch("/api/combattants", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                combattants: combattants
            })

        });

        if (!reponse.ok) {
            throw new Error("Impossible de sauvegarder la bibliothèque.");
        }

        console.log("Bibliothèque des combattants sauvegardée.");

    } catch (erreur) {

        console.error("Erreur lors de la sauvegarde des combattants :", erreur);

        alert("Une erreur est survenue lors de la sauvegarde des combattants.");

    }

}