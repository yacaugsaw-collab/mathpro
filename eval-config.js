/* Calendrier des évaluations MathPro Concours.
   Ce fichier peut être modifié directement sur GitHub (icône crayon), puis « Commit changes ».
   Heures : heure de Ouagadougou (GMT). Dates au format AAAA-MM-JJ.
   Les mêmes dates valent pour le CAPES et pour l'IES. */
const EVAL_CFG = {
  debut: "00:00",      // ouverture de l'épreuve le jour J
  duree: 24,           // durée d'ouverture en heures (24 = toute la journée, de 0h à 23h59)
  duree_copie: { capes: 4, ies: 1.5 },  // temps de composition (heures) dès que le candidat commence : CAPES pro 4 h, IES 1 h 30
  dates: [             // évaluation n°1 à n°10
    "2026-12-19", "2026-12-26", "2027-01-09", "2027-02-13", "2027-03-13",
    "2027-04-10", "2027-05-08", "2027-06-12", "2027-07-10", "2027-08-14"
  ],
  inscription: "https://forms.gle/vsgyMkWwKcTnpiZZ7",  // formulaire d'inscription en ligne

  // Corrigé réservé aux abonnés qui REMETTENT LEUR COPIE :
  corrige_apres: "fermeture", // "fermeture" = à la clôture (23h59) ; "remise" = dès la remise de la copie
  min_minutes: { capes: 60, ies: 30 },  // temps minimum de composition (minutes) avant de pouvoir remettre
  min_items_ies: 30,   // IES : nombre minimum d'items répondus (sur 40)
  min_car_capes: 50,   // CAPES : nombre minimum de caractères dans chaque cadre « Ma réponse »
  report: 7,           // abonnés sans copie remise : corrigé disponible N jours après l'épreuve

  // Offres promotionnelles sur l'abonnement ANNUEL (CAPES pro et IES).
  // du / au : dates incluses (de 0h le premier jour à 23h59 le dernier, heure de Ouagadougou).
  // Pour ajouter une offre : copier une ligne, changer les dates, le titre et le prix. Pour en retirer une : supprimer sa ligne.
  promos: [
    { du: "2026-12-11", au: "2026-12-13", titre: "Offre Fête nationale",          annuel: "10 000" },
    { du: "2026-12-14", au: "2026-12-20", titre: "Offre spéciale 1re évaluation", annuel: "10 000" }
  ]
};

/* Statistiques anonymes du Formateur : adresse du service de statistiques (Cloudflare Worker).
   Laisser vide ("") pour ne rien envoyer. Exemple : "https://mathpro-stats.votrecompte.workers.dev/e" */
var FORM_STATS_URL = "";
