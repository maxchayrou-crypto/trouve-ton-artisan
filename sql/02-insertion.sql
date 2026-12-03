-- Trouve ton artisan - Donnees initiales issues de data.xlsx
USE trouve_ton_artisan;
SET NAMES utf8mb4;
START TRANSACTION;

INSERT INTO categories (nom) VALUES
    ('Alimentation'),
    ('Bâtiment'),
    ('Fabrication'),
    ('Services')
ON DUPLICATE KEY UPDATE nom = categories.nom;

INSERT INTO specialites (nom, categorie_id)
SELECT source.nom, c.id
FROM (
    SELECT 'Bijoutier' AS nom, 'Fabrication' AS categorie
    UNION ALL
    SELECT 'Boucher' AS nom, 'Alimentation' AS categorie
    UNION ALL
    SELECT 'Boulanger' AS nom, 'Alimentation' AS categorie
    UNION ALL
    SELECT 'Chauffagiste' AS nom, 'Bâtiment' AS categorie
    UNION ALL
    SELECT 'Chocolatier' AS nom, 'Alimentation' AS categorie
    UNION ALL
    SELECT 'Coiffeur' AS nom, 'Services' AS categorie
    UNION ALL
    SELECT 'Couturier' AS nom, 'Fabrication' AS categorie
    UNION ALL
    SELECT 'Electricien' AS nom, 'Bâtiment' AS categorie
    UNION ALL
    SELECT 'Ferronier' AS nom, 'Fabrication' AS categorie
    UNION ALL
    SELECT 'Fleuriste' AS nom, 'Services' AS categorie
    UNION ALL
    SELECT 'Menuisier' AS nom, 'Bâtiment' AS categorie
    UNION ALL
    SELECT 'Plombier' AS nom, 'Bâtiment' AS categorie
    UNION ALL
    SELECT 'Toiletteur' AS nom, 'Services' AS categorie
    UNION ALL
    SELECT 'Traiteur' AS nom, 'Alimentation' AS categorie
    UNION ALL
    SELECT 'Webdesign' AS nom, 'Services' AS categorie
) AS source
JOIN categories AS c ON c.nom = source.categorie
WHERE NOT EXISTS (
    SELECT 1 FROM specialites AS s
    WHERE s.nom = source.nom AND s.categorie_id = c.id
);

INSERT INTO artisans (nom, note, ville, a_propos, email, site_web, artisan_du_mois, specialite_id)
SELECT source.nom, source.note, source.ville, source.a_propos, source.email,
       source.site_web, source.artisan_du_mois, s.id
FROM (
    SELECT 'Boucherie Dumont' AS nom, 4.5 AS note, 'Lyon' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'boucherie.dumond@gmail.com' AS email, NULL AS site_web, 0 AS artisan_du_mois, 'Boucher' AS specialite, 'Alimentation' AS categorie
    UNION ALL
    SELECT 'Au pain chaud' AS nom, 4.8 AS note, 'Montélimar' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'aupainchaud@hotmail.com' AS email, NULL AS site_web, 1 AS artisan_du_mois, 'Boulanger' AS specialite, 'Alimentation' AS categorie
    UNION ALL
    SELECT 'Chocolaterie Labbé' AS nom, 4.9 AS note, 'Lyon' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'chocolaterie-labbe@gmail.com' AS email, 'https://chocolaterie-labbe.fr' AS site_web, 1 AS artisan_du_mois, 'Chocolatier' AS specialite, 'Alimentation' AS categorie
    UNION ALL
    SELECT 'Traiteur Truchon' AS nom, 4.1 AS note, 'Lyon' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'contact@truchon-traiteur.fr' AS email, 'https://truchon-traiteur.fr' AS site_web, 0 AS artisan_du_mois, 'Traiteur' AS specialite, 'Alimentation' AS categorie
    UNION ALL
    SELECT 'Orville Salmons' AS nom, 5 AS note, 'Evian' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'o-salmons@live.com' AS email, NULL AS site_web, 1 AS artisan_du_mois, 'Chauffagiste' AS specialite, 'Bâtiment' AS categorie
    UNION ALL
    SELECT 'Mont Blanc Eléctricité' AS nom, 4.5 AS note, 'Chamonix' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'contact@mont-blanc-electricite.com' AS email, 'https://mont-blanc-electricite.com' AS site_web, 0 AS artisan_du_mois, 'Electricien' AS specialite, 'Bâtiment' AS categorie
    UNION ALL
    SELECT 'Boutot & fils' AS nom, 4.7 AS note, 'Bourg-en-bresse' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'boutot-menuiserie@gmail.com' AS email, 'https://boutot-menuiserie.com' AS site_web, 0 AS artisan_du_mois, 'Menuisier' AS specialite, 'Bâtiment' AS categorie
    UNION ALL
    SELECT 'Vallis Bellemare' AS nom, 4 AS note, 'Vienne' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'v.bellemare@gmail.com' AS email, 'https://plomberie-bellemare.com' AS site_web, 0 AS artisan_du_mois, 'Plombier' AS specialite, 'Bâtiment' AS categorie
    UNION ALL
    SELECT 'Claude Quinn' AS nom, 4.2 AS note, 'Aix-les-bains' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'claude.quinn@gmail.com' AS email, NULL AS site_web, 0 AS artisan_du_mois, 'Bijoutier' AS specialite, 'Fabrication' AS categorie
    UNION ALL
    SELECT 'Amitee Lécuyer' AS nom, 4.5 AS note, 'Annecy' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'a.amitee@hotmail.com' AS email, 'https://lecuyer-couture.com' AS site_web, 0 AS artisan_du_mois, 'Couturier' AS specialite, 'Fabrication' AS categorie
    UNION ALL
    SELECT 'Ernest Carignan' AS nom, 5 AS note, 'Le Puy-en-Velay' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'e-carigan@hotmail.com' AS email, NULL AS site_web, 0 AS artisan_du_mois, 'Ferronier' AS specialite, 'Fabrication' AS categorie
    UNION ALL
    SELECT 'Royden Charbonneau' AS nom, 3.8 AS note, 'Saint-Priest' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'r.charbonneau@gmail.com' AS email, NULL AS site_web, 0 AS artisan_du_mois, 'Coiffeur' AS specialite, 'Services' AS categorie
    UNION ALL
    SELECT 'Leala Dennis' AS nom, 3.8 AS note, 'Chambéry' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'l.dennos@hotmail.fr' AS email, 'https://coiffure-leala-chambery.fr' AS site_web, 0 AS artisan_du_mois, 'Coiffeur' AS specialite, 'Services' AS categorie
    UNION ALL
    SELECT 'C''est sup''hair' AS nom, 4.1 AS note, 'Romans-sur-Isère' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'sup-hair@gmail.com' AS email, 'https://sup-hair.fr' AS site_web, 0 AS artisan_du_mois, 'Coiffeur' AS specialite, 'Services' AS categorie
    UNION ALL
    SELECT 'Le monde des fleurs' AS nom, 4.6 AS note, 'Annonay' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'contact@le-monde-des-fleurs-annonay.fr' AS email, 'https://le-monde-des-fleurs-annonay.fr' AS site_web, 0 AS artisan_du_mois, 'Fleuriste' AS specialite, 'Services' AS categorie
    UNION ALL
    SELECT 'Valérie Laderoute' AS nom, 4.5 AS note, 'Valence' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'v-laredoute@gmail.com' AS email, NULL AS site_web, 0 AS artisan_du_mois, 'Toiletteur' AS specialite, 'Services' AS categorie
    UNION ALL
    SELECT 'CM Graphisme' AS nom, 4.4 AS note, 'Valence' AS ville, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS a_propos, 'contact@cm-graphisme.com' AS email, 'https://cm-graphisme.com' AS site_web, 0 AS artisan_du_mois, 'Webdesign' AS specialite, 'Services' AS categorie
) AS source
JOIN categories AS c ON c.nom = source.categorie
JOIN specialites AS s ON s.nom = source.specialite AND s.categorie_id = c.id
WHERE NOT EXISTS (
    SELECT 1 FROM artisans AS a
    WHERE a.nom = source.nom AND a.email = source.email AND a.specialite_id = s.id
);

COMMIT;

SELECT
    (SELECT COUNT(*) FROM categories) AS categories,
    (SELECT COUNT(*) FROM specialites) AS specialites,
    (SELECT COUNT(*) FROM artisans) AS artisans,
    (SELECT COUNT(*) FROM artisans WHERE artisan_du_mois = 1) AS artisans_du_mois;
