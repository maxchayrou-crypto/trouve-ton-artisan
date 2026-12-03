require('dotenv').config();

const express = require('express');
const { Sequelize } = require('sequelize');
const nodemailer = require('nodemailer');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');

const app = express();
app.disable('x-powered-by');

app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);
app.use(express.json({ limit: '10kb' }));
const limiteurContact = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    message:
      'Trop de demandes ont été envoyées. Réessaie dans quelques minutes.',
  },
});

let transporter;
const port = Number(process.env.PORT || 3000);

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    dialect: 'mysql',
        dialectOptions: {
      serverPublicKey: Buffer.from(
        process.env.DB_PUBLIC_KEY_BASE64,
        'base64'
      ).toString('utf8'),
    },
    logging: false,
  }
);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});
app.get('/api/categories', async (req, res) => {
  try {
    const [categories] = await sequelize.query(
      'SELECT id, nom FROM categories ORDER BY nom'
    );

    res.json(categories);
  } catch (error) {
    console.error('Erreur lors de la lecture des catégories :', error.message);
    res.status(500).json({ message: 'Impossible de charger les catégories.' });
  }
});
app.get('/api/artisans', async (req, res) => {
  const { categorie, recherche = '', duMois } = req.query;

  if (
    (categorie !== undefined &&
      (typeof categorie !== 'string' || !/^[1-9]\d*$/.test(categorie))) ||
    typeof recherche !== 'string'
  ) {
    return res.status(400).json({ message: 'Filtres invalides.' });
  }

  try {
    const [artisans] = await sequelize.query(
      `SELECT a.id, a.nom, a.note, a.ville, a.artisan_du_mois,
              s.nom AS specialite, c.nom AS categorie
       FROM artisans AS a
       JOIN specialites AS s ON s.id = a.specialite_id
       JOIN categories AS c ON c.id = s.categorie_id
       WHERE (:categorie IS NULL OR c.id = :categorie)
         AND LOCATE(:recherche, a.nom) > 0
         AND (:duMois = 0 OR a.artisan_du_mois = 1)
       ORDER BY a.nom`,
      {
        replacements: {
          categorie: categorie ?? null,
          recherche: recherche.trim(),
          duMois: duMois === '1' ? 1 : 0,
        },
      }
    );

    res.json(artisans);
  } catch (error) {
    console.error('Erreur lors de la lecture des artisans :', error.message);
    res.status(500).json({ message: 'Impossible de charger les artisans.' });
  }
});
app.get('/api/artisans/:id', async (req, res) => {
  const { id } = req.params;

  if (!/^[1-9]\d*$/.test(id)) {
    return res.status(400).json({ message: 'Identifiant invalide.' });
  }

  try {
    const [[artisan]] = await sequelize.query(
      `SELECT a.id, a.nom, a.note, a.ville, a.a_propos, a.site_web,
              s.nom AS specialite, c.nom AS categorie
       FROM artisans AS a
       JOIN specialites AS s ON s.id = a.specialite_id
       JOIN categories AS c ON c.id = s.categorie_id
       WHERE a.id = :id`,
      { replacements: { id } }
    );

    if (!artisan) {
      return res.status(404).json({ message: 'Artisan introuvable.' });
    }

    res.json(artisan);
  } catch (error) {
    console.error('Erreur lors de la lecture de la fiche :', error.message);
    res.status(500).json({ message: 'Impossible de charger la fiche artisan.' });
  }
});
app.post(
  '/api/artisans/:id/contact',
  limiteurContact,
  async (req, res) => {
  const { id } = req.params;
  const { nom, email, objet, message } = req.body;

  if (!/^[1-9]\d*$/.test(id)) {
    return res.status(400).json({ message: 'Identifiant invalide.' });
  }

  if (
    typeof nom !== 'string' ||
    typeof email !== 'string' ||
    typeof objet !== 'string' ||
    typeof message !== 'string' ||
    !nom.trim() ||
    !email.trim() ||
    !objet.trim() ||
    !message.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return res.status(400).json({
      message: 'Les champs du formulaire sont invalides.',
    });
  }

  try {
    const [[artisan]] = await sequelize.query(
      'SELECT id, nom, email FROM artisans WHERE id = :id',
      { replacements: { id } }
    );

    if (!artisan) {
      return res.status(404).json({ message: 'Artisan introuvable.' });
    }

    const info = await transporter.sendMail({
      from: '"Trouve ton artisan" <noreply@trouve-ton-artisan.test>',
      to: artisan.email,
      replyTo: email.trim(),
      subject: `[Contact] ${objet.trim()}`,
      text: [
        `Demande envoyée par : ${nom.trim()}`,
        `Adresse e-mail : ${email.trim()}`,
        '',
        message.trim(),
      ].join('\n'),
    });

    res.status(202).json({
      message: 'Message envoyé à l’artisan.',
      apercu: nodemailer.getTestMessageUrl(info),
    });
  } catch (error) {
    console.error(
      'Erreur lors de l’envoi du message :',
      error.message
    );
    res.status(500).json({ message: 'Impossible d’envoyer le message.' });
  }
  }
);
async function start() {
  try {
        const compteTest = await nodemailer.createTestAccount();

    transporter = nodemailer.createTransport({
      host: compteTest.smtp.host,
      port: compteTest.smtp.port,
      secure: compteTest.smtp.secure,
      auth: {
        user: compteTest.user,
        pass: compteTest.pass,
      },
    });

    await sequelize.authenticate();
    console.log('Connexion à MySQL réussie.');

    app.listen(port, '127.0.0.1', () => {
      console.log(`API disponible sur http://127.0.0.1:${port}`);
    });
  } catch (error) {
    console.error('Connexion à MySQL impossible :', error.message);
    process.exitCode = 1;
  }
}

start();