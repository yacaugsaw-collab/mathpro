/* Calendrier des évaluations MathPro Concours.
   Ce fichier peut être modifié directement sur GitHub (icône crayon), puis « Commit changes ».
   Heures : heure de Ouagadougou (GMT). Dates au format AAAA-MM-JJ.
   Les mêmes dates valent pour le CAPES et pour l'IES. */
const EVAL_CFG = {
  debut: "00:00",      // ouverture de l'épreuve le jour J
  duree: 24,           // durée d'ouverture en heures (24 = toute la journée, de 0h à 23h59)
  duree_copie: 4,      // temps de composition (heures) à partir du moment où le candidat commence
  dates: [             // évaluation n°1 à n°10
    "2026-12-19", "2026-12-26", "2027-01-09", "2027-02-13", "2027-03-13",
    "2027-04-10", "2027-05-08", "2027-06-12", "2027-07-10", "2027-08-14"
  ],
  inscription: "https://forms.gle/vsgyMkWwKcTnpiZZ7",  // formulaire d'inscription en ligne

  // Corrigé réservé aux abonnés qui REMETTENT LEUR COPIE :
  corrige_apres: "fermeture", // "fermeture" = à la clôture (23h59) ; "remise" = dès la remise de la copie
  min_minutes: 60,     // temps minimum de composition (minutes) avant de pouvoir remettre
  min_items_ies: 30,   // IES : nombre minimum d'items répondus (sur 40)
  min_car_capes: 50,   // CAPES : nombre minimum de caractères dans chaque cadre « Ma réponse »
  report: 7            // abonnés sans copie remise : corrigé disponible N jours après l'épreuve
};
