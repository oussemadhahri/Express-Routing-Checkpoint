// Middleware "disponible"
// Vérifie si la requête arrive pendant les heures ouvrées (lundi-vendredi, 9h-17h)
// - Si oui : appel à `next()` pour laisser passer la requête
// - Sinon : réponse 403 et rendu de la page d'erreur avec message explicatif
const disponible = (req, res, next) => {
    // Calculer la date/heure au moment de la requête
    const now = new Date();
    const day = now.getDay(); // 0 = dimanche, 1 = lundi, ..., 6 = samedi
    const hour = now.getHours();

    // Conditions métier : jour de la semaine et plage horaire
    const estSemaine = day >= 1 && day <= 5;
    const estHoraireTravail = hour >= 9 && hour < 17; // 9:00 inclus, 17:00 exclus

    if (estSemaine && estHoraireTravail) {
        // Pendant les horaires ouvrés -> continuer le traitement
        next();
        return;
    }

    // Hors horaires -> refuser l'accès et informer l'utilisateur
    res.status(403).render('erreur', {
        message: "Ce service n'est accessible qu'entre 9h et 17h, du lundi au vendredi."
    });
};

module.exports = disponible;