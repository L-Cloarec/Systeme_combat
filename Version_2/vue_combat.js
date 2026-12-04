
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
const boutonTourSuivant = document.querySelector(".bouton_tour_suivant");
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


const boutonsJetsSauvegarde = document.querySelectorAll(".bouton_jet_sauvegarde");

const boutonAjouterCombattant = document.querySelector(".bouton_ajouter_combattant");

const vueFeuilleCombattant = document.querySelector(".vue_feuille_combattant");

const boutonInitiative = document.querySelector(".bouton_zone.initiative");

let combattantsSelectionnes = [];


const champValeurDegats = document.querySelector(".champ_valeur_degats");
const boutonsValeurDegats = document.querySelectorAll(".bouton_valeur_degats");
const boutonsModeDegats = document.querySelectorAll(".bouton_mode_degats");

// Type de dégâts actuellement sélectionné
let typeDegatsSelectionne = null;

// Boutons des différents types de dégâts
const boutonsTypesElementaires = document.querySelectorAll(".bouton_type_elementaire");
// Bouton pour annuler le type sélectionné
const boutonAnnulerType = document.querySelector(".bouton_annuler_type");

const blocTypeElementaire = document.querySelector(".bloc_type_elementaire");
const blocTypeConnecteur = document.querySelector(".connecteur");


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


let modeDegatsSoins = "degats";


let combattants = [];


boutonCreer.addEventListener("click", () => {
    vueBibliotheque.style.display = "none";
    vueCreation.style.display = "block";
    const imagePortrait = vueCreation.querySelector(".image_portrait_combattant");
    const champPortrait = vueCreation.querySelector(".selection_portrait_combattant");

    imagePortrait.removeAttribute("src");
    imagePortrait.dataset.portrait = "";
    champPortrait.value = "";
});

boutonBibliotheque.addEventListener("click", () => {
    vueBibliotheque.style.display = "flex";
    vueCreation.style.display = "none";
    vueListeCombattants.style.display = "none";
    vueFeuilleCombattant.style.display = "none";
    vueModificationCombattant.style.display = "none";

    modeSelectionCombattant = "consultation";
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

    modeSelectionCombattant = "consultation";

});

let indexCombattantActif = 0;



/* =========================================================
   SÉLECTION ET APERÇU DES PORTRAITS
========================================================= */

const conteneursPortrait = [
    document.querySelector(".vue_creation_combattant .portrait_combattant"),
    document.querySelector(".vue_modification_combattant .portrait_combattant")
];

conteneursPortrait.forEach(conteneur => {

    const image = conteneur.querySelector(".image_portrait_combattant");
    const champFichier = conteneur.querySelector(".selection_portrait_combattant");

    // Cliquer sur le portrait pour sélectionner une image
    conteneur.addEventListener("click", (event) => {

        if (event.target === champFichier) return;

        champFichier.click();

    });

    // Charger l'image sélectionnée
    champFichier.addEventListener("change", () => {

        const fichier = champFichier.files[0];

        if (!fichier) return;

        if (!fichier.type.startsWith("image/")) {
            alert("Veuillez sélectionner une image.");
            return;
        }

        const lecteur = new FileReader();

        lecteur.onload = () => {

            image.src = lecteur.result;
            image.dataset.portrait = lecteur.result;

        };

        lecteur.readAsDataURL(fichier);

    });

});

/* =========================================================
   JETS D'INITIATIVE
========================================================= */

boutonInitiative.addEventListener("click", () => {

    combattantsInitiative.forEach(combattant => {

        // Récupérer le modificateur de DEX
        const dex = combattant.caracteristiques.DEX;
        const modificateurDEX = Math.floor((dex - 10) / 2);

        // Effectuer le jet
        const jet = interpreterJet(
            `1d20${modificateurDEX >= 0 ? "+" : ""}${modificateurDEX}`
        );

        if (!jet) return;

        // Enregistrer le résultat
        combattant.initiative = jet.total;

        // Récupérer l'heure
        const heure = new Date().toLocaleTimeString("fr-FR", {
            hour: "2-digit",
            minute: "2-digit"
        });

        // Construire le résultat
        const resultat = `
            <span class="heure_resultat_jet">(${heure})</span>
            <strong>${combattant.identite.nom} ${combattant.numeroInstance}</strong>
            <strong class="nom_jet_resultat"> (Initiative) </strong>
            :
            ${formaterResultatJet(jet)}
        `;

        // Ajouter à l'historique
        afficherResultatJet(resultat);

    });

    // Actualiser et trier la liste des combattants
    afficherCombattantsInitiative();

});



// Bouton <
boutonsValeurDegats[0].addEventListener("click", () => {

    const valeurActuelle = Number(champValeurDegats.value) || 0;

    champValeurDegats.value = Math.max(0, valeurActuelle - 1);

    champValeurDegats.dispatchEvent(new Event("input", { bubbles: true }));

});

// Bouton >
boutonsValeurDegats[1].addEventListener("click", () => {

    const valeurActuelle = Number(champValeurDegats.value) || 0;

    champValeurDegats.value = valeurActuelle + 1;

    champValeurDegats.dispatchEvent(new Event("input", { bubbles: true }));

});


boutonsTypesElementaires.forEach(bouton => {

    bouton.addEventListener("click", () => {

        // Enregistrer le type de dégâts
        typeDegatsSelectionne = bouton.dataset.typeDegat;

        // Récupérer la quantité de dégâts
        const valeurDegats = Math.max(
            0,
            Number(champValeurDegats.value) || 0
        );

        // Appliquer les dégâts à tous les combattants sélectionnés
        combattantsSelectionnes.forEach(combattant => {

            appliquerDegatsSoins(
                combattant,
                valeurDegats,
                "degats",
                typeDegatsSelectionne
            );

        });

        // Réinitialiser la sélection
        combattantsSelectionnes = [];

        // Fermer le panneau des types de dégâts
        blocTypeElementaire.style.display = "none";
        blocTypeConnecteur.style.display = "none";

        // Réinitialiser la quantité
        champValeurDegats.value = 0;

        // Actualiser l'affichage
        afficherCombattantsInitiative();

    });

});

boutonAnnulerType.addEventListener("click", () => {

    // Réinitialiser le type de dégâts
    typeDegatsSelectionne = null;

    console.log("Type de dégâts annulé");

});

boutonsModeDegats.forEach(bouton => {
    bouton.addEventListener("click", () => {

        if (bouton.title === "Dégâts") {

            modeDegatsSoins = "degats";

            // Afficher le panneau des types de dégâts
            blocTypeElementaire.style.display = "grid";
            blocTypeConnecteur.style.display = "grid";

        } else if (bouton.title === "Soins") {

            modeDegatsSoins = "soins";

            // Masquer le panneau des types de dégâts
            blocTypeElementaire.style.display = "none";
            blocTypeConnecteur.style.display = "none";

            // Récupérer la quantité de soins
            const valeurSoins = Math.max(0, Number(champValeurDegats.value) || 0);

            // Appliquer les soins à tous les combattants sélectionnés
            combattantsSelectionnes.forEach(combattant => {
                appliquerDegatsSoins(combattant, valeurSoins, "soins", null);
            });

            // Réinitialiser la sélection
            combattantsSelectionnes = [];

            // Réinitialiser la quantité
            champValeurDegats.value = 0;

            // Actualiser l'affichage
            afficherCombattantsInitiative();
        }

        console.log("Mode sélectionné :", modeDegatsSoins);
    });
});

/* =========================================================
   BOUTON TOUR SUIVANT
========================================================= */
boutonTourSuivant.addEventListener("click", () => {

    // Passer au combattant suivant
    indexCombattantActif++;

    // Revenir au premier combattant après le dernier
    if (indexCombattantActif >= combattantsInitiative.length) {
        indexCombattantActif = 0;
    }

    // Actualiser l'affichage
    afficherCombattantsInitiative();

});
/* =========================================================
   JETS DE SAUVEGARDE DES COMBATTANTS
========================================================= */

boutonsJetsSauvegarde.forEach(bouton => {

    bouton.addEventListener("click", () => {

        const caracteristique = bouton.dataset.caracSauvegarde;

        combattantsSelectionnes.forEach(combattant => {

            const valeur = combattant.caracteristiques[caracteristique];
            const jetsSauvegarde = combattant.informations.jetsSauvegarde || "";

            const correspondance = jetsSauvegarde.match(
                new RegExp(`(?:^|[,\\s])${caracteristique}\\s*([+-]?\\d+)(?=$|[,\\s])`)
            );

            const bonus = correspondance
                ? Number(correspondance[1])
                : Math.floor((valeur - 10) / 2);

            const nom = `${combattant.identite.nom} ${combattant.numeroInstance}`;

            lancerJetCombattant(nom, bonus, "sauvegarde");

        });

        // Désélectionner tous les combattants
        combattantsSelectionnes = [];

        // Actualiser l'affichage
        afficherCombattantsInitiative();

    });

});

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

    const imagePortraitCreation = vueCreation.querySelector(".image_portrait_combattant");

    nouveauCombattant.identite.portrait =
        imagePortraitCreation.dataset.portrait || "";

    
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
    const nomsInformations = ["jetsSauvegarde","competences","vulnerabilites","resistance","immunites","sens","langages"];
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

    const imagePortraitModification = vueModificationCombattant.querySelector(".image_portrait_combattant");

    combattantModifie.identite.portrait =
        imagePortraitModification.dataset.portrait || "";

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
        "resistance",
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

    ouvrirFicheCombattant(combattantSelectionne);

});

function ouvrirFicheCombattant(combattant) {

    combattantSelectionne = combattant;

    // Affichage de l'identité
    nomCombattantFeuille.textContent =
        combattantSelectionne.numeroInstance !== undefined
            ? `${combattantSelectionne.identite.nom} ${combattantSelectionne.numeroInstance}`
            : combattantSelectionne.identite.nom; 
            
    const imagePortrait = portraitCombattantFeuille.querySelector(".image_portrait_combattant");

    imagePortrait.src = combattant.identite.portrait || "";

    tailleCombattantFeuille.textContent = combattantSelectionne.identite.taille;
    typeCombattantFeuille.textContent = combattantSelectionne.identite.type;
    zoneCombattantFeuille.textContent = combattantSelectionne.identite.zone;
    sousZoneCombattantFeuille.textContent = combattantSelectionne.identite.sousZone;


    // Affichage des statistiques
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
        "resistance",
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

            mettreEnSurbrillanceTypesDegats(
                nouveauBloc.querySelector(".description_element_combattant")
            );

            dernierElement.insertAdjacentElement("afterend", nouveauBloc);

            dernierElement = nouveauBloc;

        });

    });

    // Affichage de la fiche
    vueListeCombattants.style.display = "none";
    vueFeuilleCombattant.style.display = "block";

}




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

    // Trier les combattants par initiative décroissante
    combattantsInitiative.sort((a, b) => {
        return (b.initiative ?? -Infinity) - (a.initiative ?? -Infinity);
    });

    // Parcourir les combattants de la rencontre
    combattantsInitiative.forEach((combattant, index) => {

        const bloc = document.createElement("div");
        bloc.className = "bloc_combattant_initiative";

        // Restaurer l'apparence de sélection si nécessaire
        if (combattantsSelectionnes.includes(combattant)) {
            bloc.classList.add("combattant_selectionne");
        }

        // Gérer la sélection et l'ouverture de la fiche du combattant
        bloc.addEventListener("click", (event) => {

            // Ne pas déclencher depuis les boutons ou le champ initiative
            if (event.target.closest("button, input")) {
                return;
            }

            if (event.ctrlKey) {

                // Ctrl + clic : ajouter ou retirer le combattant
                const indexSelection = combattantsSelectionnes.indexOf(combattant);

                if (indexSelection !== -1) {
                    combattantsSelectionnes.splice(indexSelection, 1);
                } else {
                    combattantsSelectionnes.push(combattant);
                }

            } else {

                // Clic simple : sélectionner uniquement ce combattant
                combattantsSelectionnes = [combattant];

            }

            // Actualiser l'affichage de la sélection
            afficherCombattantsInitiative();

            // Ouvrir la fiche du combattant
            ouvrirFicheCombattant(combattant);

        });

        const contenu = document.createElement("div");
        contenu.className = "contenu_combattant_initiative";

        const initiative = document.createElement("input");
        initiative.type = "number";
        initiative.className = "initiative_combattant";
        initiative.value = combattant.initiative ?? "";
        initiative.placeholder = "—";

        // Colorer le champ du combattant dont c'est le tour
        if (index === indexCombattantActif && combattant.initiative !== null) {
            initiative.style.backgroundColor = "#151F2D";
            initiative.style.color = "#810009";
            initiative.style.fontWeight = "bold";
        }

        initiative.addEventListener("change", () => {

            // Enregistrer la nouvelle initiative
            combattant.initiative = initiative.value === ""
                ? null
                : Number(initiative.value);

            // Actualiser et trier la liste
            afficherCombattantsInitiative();

        });

        const commandes = document.createElement("div");
        commandes.className = "commandes_combattant_initiative";

        const boutonSupprimerCombattant = document.createElement("button");
        boutonSupprimerCombattant.type = "button";
        boutonSupprimerCombattant.className = "bouton_supprimer_combattant_initiative";
        boutonSupprimerCombattant.textContent = "×";
        boutonSupprimerCombattant.title = "Retirer ce combattant de la rencontre";

        boutonSupprimerCombattant.addEventListener("click", () => {

            const indexCombattant = combattantsInitiative.indexOf(combattant);

            if (indexCombattant !== -1) {
                combattantsInitiative.splice(indexCombattant, 1);
            }

            // Retirer également le combattant de la sélection
            combattantsSelectionnes = combattantsSelectionnes.filter(
                element => element !== combattant
            );

            afficherCombattantsInitiative();

        });

        commandes.appendChild(boutonSupprimerCombattant);

        const actions = document.createElement("div");
        actions.className = "actions_combattant_initiative";

        const boutonOuvrirFiche = document.createElement("button");
        boutonOuvrirFiche.type = "button";
        boutonOuvrirFiche.className = "bouton_ouvrir_fiche_combattant";
        boutonOuvrirFiche.textContent = "+";
        boutonOuvrirFiche.title = "Ouvrir la fiche du combattant";

        boutonOuvrirFiche.addEventListener("click", () => {
            ouvrirFicheCombattant(combattantsInitiative[index]);
        });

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


        // Types de dégâts activables / désactivables
        const typesDegats = [
            { nom: "Tranchant", fichier: "tranchant" },
            { nom: "Contondant", fichier: "contondant" },
            { nom: "Perforant", fichier: "perforant" },
            { nom: "Force", fichier: "force" },
            { nom: "Radiant", fichier: "radiant" },
            { nom: "Nécrotique", fichier: "necrotique" },
            { nom: "Poison", fichier: "poison" },
            { nom: "Acide", fichier: "acide" },
            { nom: "Froid", fichier: "froid" },
            { nom: "Feu", fichier: "feu" },
            { nom: "Foudre", fichier: "foudre" },
            { nom: "Tonnerre", fichier: "tonnerre" },
            { nom: "Psychique", fichier: "psychique" }
        ];

        const blocTypesDegats = document.createElement("div");
        blocTypesDegats.className = "bloc_type_elementaire_statut";

        typesDegats.forEach(type => {

            const section = document.createElement("section");
            section.className = "sous_conteneur_elementaire_statut";

            const bouton = document.createElement("button");
            bouton.type = "button";
            bouton.className = "bouton_type_elementaire_statut";
            bouton.dataset.typeDegat = type.fichier;
            bouton.title = type.nom;

            const image = document.createElement("img");
            image.src = `image_type_coup/${type.fichier}.svg`;
            image.alt = `Dégâts ${type.nom.toLowerCase()}`;

            bouton.appendChild(image);
            section.appendChild(bouton);
            blocTypesDegats.appendChild(section);

            bouton.addEventListener("click", (event) => {

                event.stopPropagation();

                bouton.classList.toggle("actif");

            });

        });

        informations.appendChild(blocTypesDegats);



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

    const imagePortrait = vueModificationCombattant.querySelector(".image_portrait_combattant");
    const champPortrait = vueModificationCombattant.querySelector(".selection_portrait_combattant");

    imagePortrait.src = combattant.identite.portrait || "";
    imagePortrait.dataset.portrait = combattant.identite.portrait || "";

    champPortrait.value = "";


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
        "resistance",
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


/* =========================================================
   DEGATS ELEMENTAIRE
========================================================= */
function combattantPossedeType(combattant, categorie, typeDegat) {

    const informations = combattant.informations[categorie];

    if (!informations) {
        return false;
    }

    // Normaliser les textes pour ignorer les accents et la casse
    const normaliser = texte => texte
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toLowerCase();

    const types = informations.split(",").map(normaliser);

    return types.includes(normaliser(typeDegat));

}

function calculerMultiplicateurDegats(combattant, typeDegat) {

    // Immunité : aucun dégât
    if (combattantPossedeType(combattant, "immunites", typeDegat)) {
        return 0;
    }

    // Résistance : moitié des dégâts
    if (combattantPossedeType(combattant, "resistance", typeDegat)) {
        return 0.5;
    }

    // Vulnérabilité : double des dégâts
    if (combattantPossedeType(combattant, "vulnerabilites", typeDegat)) {
        return 2;
    }

    // Dégâts normaux
    return 1;

}
function appliquerDegatsSoins(combattant, valeur, mode, typeDegat) {

    const pointsVie = combattant.statistiques.pointsVie;

    if (mode === "degats") {

        const multiplicateur = calculerMultiplicateurDegats(combattant, typeDegat);

        const degatsFinaux = Math.floor(valeur * multiplicateur);

        pointsVie.actuels = Math.max(0, pointsVie.actuels - degatsFinaux);

    } else if (mode === "soins") {

        pointsVie.actuels = Math.min(
            pointsVie.maximum,
            pointsVie.actuels + valeur
        );

    }

}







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
   MISE EN SURBRILLANCE DES TYPES DE DÉGÂTS ET DE SOINS
========================================================= */

function mettreEnSurbrillanceTypesDegats(element) {

    const typesDegats = [
        "Tranchant",
        "Contondant",
        "Perforant",
        "Radiant",
        "Nécrotique",
        "Poison",
        "Acide",
        "Froid",
        "Feu",
        "Foudre",
        "Tonnerre",
        "Psychique",
        "Soin"
    ];

    const expression = new RegExp(
        `\\b(${typesDegats.join("|")})\\b`,
        "gi"
    );

    element.innerHTML = element.innerHTML.replace(
        expression,
        '<span class="type-degat-interactif" data-type-degat="$1">$1</span>'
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

    // Envoyer le résultat sur Discord
    envoyerMessageDiscord(
        `**${nomCombattant} (${nomType})** : ${jet.nombreDes}d${jet.facesDes} (${jet.resultats.join(" + ")}) ${jet.bonus >= 0 ? "+" : "-"} ${Math.abs(jet.bonus)} = **${jet.total}**`
    );

});

vueFeuilleCombattant.addEventListener("click", (event) => {

    const caracteristiqueCliquee = event.target.closest(".caracteristique_combattant");

    if (!caracteristiqueCliquee) return;

    const nomCaracteristique = caracteristiqueCliquee
        .querySelector(".nom-caracteristique")
        .textContent.trim();

    const champValeur = caracteristiqueCliquee
        .querySelector(".valeur-caracteristique");

    const valeur = Number(champValeur.value);

    if (champValeur.value === "" || !Number.isFinite(valeur)) return;

    const modificateur = Math.floor((valeur - 10) / 2);

    lancerJetCombattant(nomCaracteristique, modificateur, "caracteristique");

});

/* =========================================================
   LANCEMENT DES JETS DE STATUT DEPUIS LES TYPES DE DÉGÂTS
========================================================= */

vueFeuilleCombattant.addEventListener("click", (event) => {

    const typeClique = event.target.closest(".type-degat-interactif");

    if (!typeClique) return;

    const typeDegat = typeClique.dataset.typeDegat;

    const jet = interpreterJet("1d100");

    if (!jet) return;

    const heure = new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit"
    });

    const nomCombattant = combattantSelectionne.identite.nom;

    const nomType = `St. ${typeDegat}`;

    const resultat = `
        <span class="heure_resultat_jet">(${heure})</span>
        <strong>${nomCombattant}</strong>
        <strong class="nom_jet_resultat"> (${nomType}) </strong>
        :
        ${formaterResultatJet(jet)}
    `;

    afficherResultatJet(resultat);

    // Envoyer le résultat sur Discord
    envoyerMessageDiscord(
        `**${nomCombattant} (${nomType})** : 1d100 (${jet.resultats.join(" + ")}) = **${jet.total}**`
    );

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