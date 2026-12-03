import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Link,
  Outlet,
  Route,
  Routes,
  useNavigate,
   useOutletContext,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import './App.css';

function ArtisanCard({ artisan }) {
  return (
    <article className="artisan-card h-100">
      <div className="artisan-image" aria-hidden="true">
        {artisan.specialite.slice(0, 1)}
      </div>

      <div className="p-4">
        <h3>{artisan.nom}</h3>
        <p className="rating">★ {artisan.note} / 5</p>
        <p className="mb-1">{artisan.specialite}</p>
        <p className="text-muted mb-0">{artisan.ville}</p>
        <Link className="artisan-link" to={`/artisans/${artisan.id}`}>
  Consulter la fiche
</Link>
      </div>
    </article>
  );
}

function HeaderFooter() {
  const [categories, setCategories] = useState([]);
  const [recherche, setRecherche] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    async function chargerCategories() {
      const response = await fetch('/api/categories');

      if (response.ok) {
        setCategories(await response.json());
      }
    }

    chargerCategories();
  }, []);

  function lancerRecherche(event) {
    event.preventDefault();

    const texte = recherche.trim();

    if (texte) {
      navigate(`/artisans?recherche=${encodeURIComponent(texte)}`);
    }
  }

  return (
    <>
      <header className="site-header">
        <div className="container py-3">
          <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-3">
            <Link className="brand" to="/">
              <span>Trouve ton artisan !</span>
              <small>Avec la région Auvergne-Rhône-Alpes</small>
            </Link>

            <form className="search-form ms-lg-auto" onSubmit={lancerRecherche}>
              <label className="visually-hidden" htmlFor="recherche">
                Rechercher un artisan
              </label>

              <input
                id="recherche"
                type="search"
                placeholder="Rechercher un artisan"
                value={recherche}
                onChange={(event) => setRecherche(event.target.value)}
              />

              <button type="submit">Rechercher</button>
            </form>
          </div>

          <nav className="category-nav mt-3" aria-label="Catégories">
            {categories.map((categorie) => (
              <Link
                key={categorie.id}
                to={`/artisans?categorie=${categorie.id}`}
              >
                {categorie.nom}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <Outlet context={{ categories }} />

      <footer className="site-footer">
        <div className="container py-5">
          <div className="row gy-4">
            <div className="col-md-6">
              <h2>Trouve ton artisan !</h2>
              <p className="mb-0">
                101 cours Charlemagne<br />
                CS 20033<br />
                69269 Lyon Cedex 02<br />
                +33 (0)4 26 73 40 00
              </p>
            </div>

            <div className="col-md-6">
              <h2>Informations légales</h2>
              <ul className="list-unstyled mb-0">
  <li>
    <Link to="/mentions-legales">Mentions légales</Link>
  </li>
  <li>
    <Link to="/donnees-personnelles">Données personnelles</Link>
  </li>
  <li>
    <Link to="/accessibilite">Accessibilité</Link>
  </li>
  <li>
    <Link to="/cookies">Cookies</Link>
  </li>
</ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

function Accueil() {
  const [artisansDuMois, setArtisansDuMois] = useState([]);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    async function chargerArtisansDuMois() {
      try {
        const response = await fetch('/api/artisans?duMois=1');

        if (!response.ok) {
          throw new Error();
        }

        setArtisansDuMois(await response.json());
      } catch {
        setErreur('Impossible de charger les artisans du mois.');
      }
    }

    chargerArtisansDuMois();
  }, []);

  return (
    <main>
      <section className="hero-section">
        <div className="container py-5">
          <div className="row align-items-center gy-4">
            <div className="col-lg-7">
              <p className="eyebrow">Artisans d’Auvergne-Rhône-Alpes</p>
              <h1>Trouvez un artisan près de chez vous</h1>
              <p className="hero-text">
                Découvrez les savoir-faire de la région et contactez facilement
                l’artisan correspondant à votre besoin.
              </p>

              <a className="btn btn-primary btn-lg" href="#artisans-du-mois">
                Découvrir les artisans
              </a>
            </div>

            <div className="col-lg-5">
              <div className="hero-illustration" aria-hidden="true">
                <span>⌂</span>
                <span>⚒</span>
                <span>✦</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <h2>Comment trouver mon artisan ?</h2>

        <div className="row g-3 mt-1">
          {[
            'Choisir la catégorie d’artisanat dans le menu.',
            'Choisir un artisan.',
            'Le contacter via le formulaire de contact.',
            'Une réponse sera apportée sous 48 h.',
          ].map((etape, index) => (
            <div className="col-md-6 col-xl-3" key={etape}>
              <article className="step-card h-100">
                <span>{index + 1}</span>
                <p>{etape}</p>
              </article>
            </div>
          ))}
        </div>
      </section>

      <section id="artisans-du-mois" className="container py-5">
        <p className="eyebrow">Une sélection locale</p>
        <h2 className="mb-4">Les artisans du mois</h2>

        {erreur && <p className="alert alert-danger">{erreur}</p>}

        <div className="row g-4">
          {artisansDuMois.map((artisan) => (
            <div className="col-md-6 col-lg-4" key={artisan.id}>
              <ArtisanCard artisan={artisan} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function ListeArtisans() {
  const { categories } = useOutletContext();
  const [searchParams] = useSearchParams();
  const [artisans, setArtisans] = useState([]);
  const [erreur, setErreur] = useState('');

  const categorieId = searchParams.get('categorie');
  const recherche = searchParams.get('recherche') || '';

  const categorie = categories.find(
    (item) => item.id === Number(categorieId)
  );

  useEffect(() => {
    async function chargerArtisans() {
      try {
        const parametres = new URLSearchParams();

        if (categorieId) {
          parametres.set('categorie', categorieId);
        }

        if (recherche) {
          parametres.set('recherche', recherche);
        }

        const response = await fetch(`/api/artisans?${parametres}`);

        if (!response.ok) {
          throw new Error();
        }

        setArtisans(await response.json());
      } catch {
        setErreur('Impossible de charger les artisans.');
      }
    }

    chargerArtisans();
  }, [categorieId, recherche]);

  let titre = 'Tous les artisans';

  if (categorie) {
    titre = `Artisans — ${categorie.nom}`;
  }

  if (recherche) {
    titre = `Résultats pour « ${recherche} »`;
  }

  return (
    <main className="container py-5">
      <p className="eyebrow">Trouve ton artisan</p>
      <h1 className="page-title">{titre}</h1>

      {erreur && <p className="alert alert-danger">{erreur}</p>}

      {!erreur && (
        <p className="mb-4">
          {artisans.length} artisan{artisans.length > 1 ? 's' : ''} trouvé
          {artisans.length > 1 ? 's' : ''}.
        </p>
      )}

      <div className="row g-4">
        {artisans.map((artisan) => (
          <div className="col-md-6 col-lg-4" key={artisan.id}>
            <ArtisanCard artisan={artisan} />
          </div>
        ))}
      </div>
    </main>
  );
}
function FicheArtisan() {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);
  const [erreur, setErreur] = useState('');
  const [statut, setStatut] = useState('');
  const [formulaire, setFormulaire] = useState({
    nom: '',
    email: '',
    objet: '',
    message: '',
  });

  useEffect(() => {
    async function chargerArtisan() {
      try {
        const response = await fetch(`/api/artisans/${id}`);

        if (!response.ok) {
          throw new Error();
        }

        setArtisan(await response.json());
      } catch {
        setErreur('Artisan introuvable.');
      }
    }

    chargerArtisan();
  }, [id]);

  function modifierChamp(event) {
    setFormulaire({
      ...formulaire,
      [event.target.name]: event.target.value,
    });
  }

  async function envoyerMessage(event) {
    event.preventDefault();
    setStatut('');

    try {
      const response = await fetch(`/api/artisans/${id}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formulaire),
      });

      const resultat = await response.json();

      if (!response.ok) {
        throw new Error(
          resultat.message || 'Impossible d’envoyer le message.'
        );
      }

      setStatut(
        'Votre message a bien été envoyé. L’artisan vous répondra sous 48 h.'
      );

      setFormulaire({
        nom: '',
        email: '',
        objet: '',
        message: '',
      });
    } catch (error) {
      setStatut(error.message);
    }
  }

  if (erreur) {
    return (
      <main className="container py-5">
        <h1>Artisan introuvable</h1>
        <p>{erreur}</p>
        <Link className="btn btn-primary" to="/artisans">
          Voir les artisans
        </Link>
      </main>
    );
  }

  if (!artisan) {
    return (
      <main className="container py-5">
        <p>Chargement de la fiche artisan…</p>
      </main>
    );
  }

  const siteWeb = artisan.site_web
    ? artisan.site_web.startsWith('http')
      ? artisan.site_web
      : `https://${artisan.site_web.replace(/^\/+/, '')}`
    : null;

  return (
    <main className="container py-5">
      <Link className="back-link" to="/artisans">
        ← Retour aux artisans
      </Link>

      <div className="row gy-5 mt-1">
        <div className="col-lg-7">
          <div className="artisan-image artisan-image-detail" aria-hidden="true">
            {artisan.specialite.slice(0, 1)}
          </div>

          <p className="eyebrow mt-4">{artisan.categorie}</p>
          <h1>{artisan.nom}</h1>
          <p className="rating">★ {artisan.note} / 5</p>
          <p className="lead">{artisan.specialite} · {artisan.ville}</p>

          <h2 className="mt-5">À propos</h2>
          <p>{artisan.a_propos}</p>

          {siteWeb && (
            <a
              className="btn btn-outline-primary mt-2"
              href={siteWeb}
              target="_blank"
              rel="noreferrer"
            >
              Visiter le site web
            </a>
          )}
        </div>

        <div className="col-lg-5">
          <section className="contact-card">
            <h2>Contacter l’artisan</h2>
            <p>
              Décrivez votre demande. Une réponse vous sera apportée sous 48 h.
            </p>

            <form onSubmit={envoyerMessage}>
              <div className="mb-3">
                <label className="form-label" htmlFor="nom">
                  Nom
                </label>
                <input
                  className="form-control"
                  id="nom"
                  name="nom"
                  value={formulaire.nom}
                  onChange={modifierChamp}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="email">
                  Adresse e-mail
                </label>
                <input
                  className="form-control"
                  id="email"
                  name="email"
                  type="email"
                  value={formulaire.email}
                  onChange={modifierChamp}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="objet">
                  Objet
                </label>
                <input
                  className="form-control"
                  id="objet"
                  name="objet"
                  value={formulaire.objet}
                  onChange={modifierChamp}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="message">
                  Message
                </label>
                <textarea
                  className="form-control"
                  id="message"
                  name="message"
                  rows="6"
                  value={formulaire.message}
                  onChange={modifierChamp}
                  required
                />
              </div>

              <button className="btn btn-primary w-100" type="submit">
                Envoyer le message
              </button>

              {statut && (
                <p className="mt-3 mb-0" aria-live="polite">
                  {statut}
                </p>
              )}
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
function PageLegale({ titre }) {
  return (
    <main className="container py-5">
      <p className="eyebrow">Informations légales</p>
      <h1>{titre}</h1>
      <p className="lead">Page en construction.</p>
      <p>
        Cette page sera complétée prochainement par un cabinet spécialisé.
      </p>
    </main>
  );
}
function PageIntrouvable() {
  return (
    <main className="container py-5">
      <h1>Page non trouvée</h1>
      <p>La page demandée est introuvable.</p>
      <Link className="btn btn-primary" to="/">
        Retour à l’accueil
      </Link>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<HeaderFooter />}>
          <Route path="/" element={<Accueil />} />
          <Route path="/artisans" element={<ListeArtisans />} />
          <Route path="/artisans/:id" element={<FicheArtisan />} />
          <Route
  path="/mentions-legales"
  element={<PageLegale titre="Mentions légales" />}
/>
<Route
  path="/donnees-personnelles"
  element={<PageLegale titre="Données personnelles" />}
/>
<Route
  path="/accessibilite"
  element={<PageLegale titre="Accessibilité" />}
/>
<Route
  path="/cookies"
  element={<PageLegale titre="Cookies" />}
/>
          <Route path="*" element={<PageIntrouvable />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;