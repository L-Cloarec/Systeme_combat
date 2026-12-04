/* =========================================================
   MODÈLE DE DONNÉES D'UN COMBATTANT
========================================================= */

const modeleCombattant = {

    /* IDENTITÉ */
    identite: {
        nom: "",
        portrait: "",
        taille: "",
        type: "",
        zone: "",
        sousZone: ""
    },

    /* STATISTIQUES */
    statistiques: {
        classeArmure: 0,

        pointsVie: {
            actuels: 0,
            maximum: 0
        },

        vitesse: {
            sol: 0,
            souterraine: 0,
            escalade: 0,
            vol: 0,
            nage: 0
        }
    },

    /* CARACTÉRISTIQUES */
    caracteristiques: {
        FOR: 10,
        DEX: 10,
        CON: 10,
        INT: 10,
        SAG: 10,
        CHA: 10
    },

    /* INFORMATIONS COMPLÉMENTAIRES */
    informations: {
        jetsSauvegarde: "",
        competences: "",
        vulnerabilites: "",
        resistance: "",
        immunites: "",
        sens: "",
        langages: ""
    },

    /* TRAITS PASSIFS */
    traitsPassifs: [],

    /* RÉACTIONS */
    reactions: [],

    /* ACTIONS */
    actions: [],

    /* COMBATTANT LÉGENDAIRE */
    capacitesLegendaires: [],

    /* EFFETS RÉGIONAUX */
    effetsRegionaux: [],

    /* ÉQUIPEMENTS */
    equipements: []

};