import { useEffect, useMemo, useState } from "react";
import {
  applicationDataRepository,
  dailyRepository,
  statusRepository,
  subcategoryRepository,
  trackerRepository,
} from "./data/repositories";
import { initialiserExemples } from "./features/configuration/seed";
import { calculerEtatJour } from "./domain/day-state";
import { Icon } from "./components/Icon";
import { StatusChip } from "./components/StatusChip";
import {
  ajouterJours,
  construireDatesDeSemaine,
  construireJoursDuMois,
  couleurMoyenne,
  dateVersTexte,
  texteVersDate,
} from "./domain/calendar";
import type {
  DailyEntry,
  Status,
  Subcategory,
  Tracker,
} from "./domain/types";

type Onglet = "aujourd-hui" | "calendrier" | "synthese" | "configuration";
type VueCalendrier = "mois" | "semaine";
type VueConfiguration = "suivi" | "reglages";

const couleurs = ["#d95f59", "#d89b3c", "#4f8a63", "#597ca8", "#8871a8"];

function dateLocale(date = new Date()) {
  const annee = date.getFullYear();
  const mois = String(date.getMonth() + 1).padStart(2, "0");
  const jour = String(date.getDate()).padStart(2, "0");
  return `${annee}-${mois}-${jour}`;
}

function nombreJoursMoisCourant() {
  const maintenant = new Date();
  return new Date(
    maintenant.getFullYear(),
    maintenant.getMonth() + 1,
    0,
  ).getDate();
}

function etatAbregé(etat: "complet" | "incomplet" | "sans-saisie") {
  if (etat === "complet") return "Complet";
  if (etat === "incomplet") return "À compléter";
  return "Aucune saisie";
}

function nouvelId() {
  return crypto.randomUUID();
}

export function App() {
  const [onglet, setOnglet] = useState<Onglet>("aujourd-hui");
  const [trackerDetailId, setTrackerDetailId] = useState<string | null>(null);
  const [elementDeplaceId, setElementDeplaceId] = useState("");
  const [trackers, setTrackers] = useState<Tracker[]>([]);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [statuses, setStatuses] = useState<Status[]>([]);
  const [entries, setEntries] = useState<DailyEntry[]>([]);
  const [chargementInitial, setChargementInitial] = useState(true);
  const [erreurChargement, setErreurChargement] = useState("");
  const [date, setDate] = useState(dateLocale());
  const [commentaire, setCommentaire] = useState("");
  const [trackerSelectionne, setTrackerSelectionne] = useState<string>("");
  const [sousCategorieSelectionnee, setSousCategorieSelectionnee] =
    useState<string>("");
  const [nomTracker, setNomTracker] = useState("");
  const [nomSousCategorie, setNomSousCategorie] = useState("");
  const [nomStatut, setNomStatut] = useState("");
  const [couleurStatut, setCouleurStatut] = useState(couleurs[0]);
  const [couleurTracker, setCouleurTracker] = useState(couleurs[3]);
  const [afficherFormTracker, setAfficherFormTracker] = useState(false);
  const [heureRappel, setHeureRappel] = useState(
    localStorage.getItem("heure-rappel") ?? "20:00",
  );
  const [messageSucces, setMessageSucces] = useState("");
  const [rappelVisible, setRappelVisible] = useState(false);
  const [vueConfiguration, setVueConfiguration] =
    useState<VueConfiguration>("suivi");
  const [modeSombre, setModeSombre] = useState(
    localStorage.getItem("theme") === "sombre",
  );
  const [vueCalendrier, setVueCalendrier] = useState<VueCalendrier>("mois");
  const [dateCalendrier, setDateCalendrier] = useState(
    texteVersDate(dateLocale()),
  );

  function naviguerVersOnglet(nouvelOnglet: Onglet) {
    if (onglet === nouvelOnglet && !trackerDetailId) return;
    setOnglet(nouvelOnglet);
    setTrackerDetailId(null);
    if (nouvelOnglet === "configuration") setVueConfiguration("suivi");
    window.history.pushState(
      {
        onglet: nouvelOnglet,
        trackerDetailId: null,
        vueConfiguration: nouvelOnglet === "configuration" ? "suivi" : undefined,
      },
      "",
      `#${nouvelOnglet}`,
    );
  }

  function ouvrirDetailTracker(trackerId: string) {
    setOnglet("configuration");
    setTrackerDetailId(trackerId);
    setTrackerSelectionne(trackerId);
    setSousCategorieSelectionnee(
      subcategories.find((item) => item.trackerId === trackerId)?.id ?? "",
    );
    window.history.pushState(
      { onglet: "configuration", trackerDetailId: trackerId },
      "",
      `#configuration-${trackerId}`,
    );
  }

  function revenirALaListeTrackers() {
    window.history.back();
  }

  useEffect(() => {
    const lireEtatHistorique = (event: PopStateEvent) => {
      const etat = event.state as
        | {
            onglet?: Onglet;
            trackerDetailId?: string | null;
            vueConfiguration?: VueConfiguration;
          }
        | null;
      setOnglet(etat?.onglet ?? "aujourd-hui");
      setTrackerDetailId(etat?.trackerDetailId ?? null);
      setVueConfiguration(etat?.vueConfiguration ?? "suivi");
    };
    window.history.replaceState(
      { onglet, trackerDetailId, vueConfiguration },
      "",
      window.location.href,
    );
    window.addEventListener("popstate", lireEtatHistorique);
    return () => window.removeEventListener("popstate", lireEtatHistorique);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function chargerDonnees(reessayer = false) {
    if (reessayer) setChargementInitial(true);
    setErreurChargement("");
    try {
      await initialiserExemples();
      const [t, s, st, e] = await Promise.all([
        trackerRepository.getAll(),
        subcategoryRepository.getAll(),
        statusRepository.getAll(),
        dailyRepository.getAllEntries(),
      ]);
      setTrackers(t);
      setSubcategories(s);
      setStatuses(st);
      setEntries(e);
      setTrackerSelectionne((courant) => courant || t[0]?.id || "");
      setSousCategorieSelectionnee((courant) =>
        courant || s.find((item) => item.trackerId === t[0]?.id)?.id || "",
      );
    } catch (error) {
      console.error("Chargement des données locales impossible", error);
      if (error instanceof Error) {
        console.error(error.name, error.message, error.stack);
      }
      setErreurChargement("Impossible de charger vos données locales.");
    } finally {
      setChargementInitial(false);
    }
  }

  useEffect(() => {
    // Chargement asynchrone de la base IndexedDB au démarrage.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void chargerDonnees();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = modeSombre ? "sombre" : "clair";
    localStorage.setItem("theme", modeSombre ? "sombre" : "clair");
  }, [modeSombre]);

  useEffect(() => {
    let annule = false;
    void dailyRepository.getComment(date).then((result) => {
      if (!annule) setCommentaire(result?.text ?? "");
    });
    return () => {
      annule = true;
    };
  }, [date]);

  const sousCategoriesActives = useMemo(
    () => subcategories.filter((item) => item.active),
    [subcategories],
  );
  const trackersActifs = useMemo(
    () => trackers.filter((item) => item.active),
    [trackers],
  );
  const gommettesDuJour = useMemo(
    () =>
      new Map(
        entries
          .filter((item) => item.date === date)
          .map((item) => [item.subcategoryId, item.statusId]),
      ),
    [entries, date],
  );
  const etatDuJour = calculerEtatJour(
    sousCategoriesActives.map((item) => item.id),
    gommettesDuJour,
  );

  const statutParId = useMemo(
    () => new Map(statuses.map((statut) => [statut.id, statut])),
    [statuses],
  );
  function resumeJour(cle: string) {
    const gommettes = new Map(
      entries
        .filter((item) => item.date === cle)
        .map((item) => [item.subcategoryId, item.statusId]),
    );
    const points = trackersActifs.flatMap((tracker) => {
      const couleursDesSousCategories = subcategories
        .filter(
          (item) => item.trackerId === tracker.id && item.active,
        )
        .flatMap((item) => {
          const statut = statutParId.get(gommettes.get(item.id) ?? "");
          return statut ? [statut.color] : [];
        });
      const couleur = couleurMoyenne(couleursDesSousCategories);
      if (!couleur) return [];
      return [
        {
          subcategoryId: tracker.id,
          statusId: tracker.id,
          label: `${tracker.name} : moyenne`,
          color: couleur,
        },
      ];
    });
    const etat = calculerEtatJour(
      sousCategoriesActives.map((item) => item.id),
      gommettes,
    );
    return { points, etat };
  }

  useEffect(() => {
    const verifierRappel = () => {
      const maintenant = new Date();
      const heureActuelle = `${String(maintenant.getHours()).padStart(2, "0")}:${String(maintenant.getMinutes()).padStart(2, "0")}`;
      const cle = `rappel-envoye-${dateLocale(maintenant)}`;

      if (heureActuelle !== heureRappel || localStorage.getItem(cle)) {
        return;
      }

      if (etatDuJour !== "complet") {
        setRappelVisible(true);
        localStorage.setItem(cle, "oui");
        if (
          "Notification" in window &&
          Notification.permission === "granted"
        ) {
          new Notification("Suivi quotidien", {
            body: "Il reste des éléments à compléter pour aujourd'hui.",
          });
        }
      }
    };

    const intervalle = window.setInterval(verifierRappel, 60_000);
    verifierRappel();
    return () => window.clearInterval(intervalle);
  }, [etatDuJour, heureRappel]);

  async function choisirStatut(subcategoryId: string, statusId: string) {
    const existante = gommettesDuJour.get(subcategoryId);
    if (existante === statusId) {
      await dailyRepository.deleteEntry(date, subcategoryId);
      setEntries((courantes) =>
        courantes.filter(
          (item) => item.date !== date || item.subcategoryId !== subcategoryId,
        ),
      );
      return;
    }

    const entree: DailyEntry = {
      id: `${date}:${subcategoryId}`,
      date,
      subcategoryId,
      statusId,
    };
    await dailyRepository.saveEntry(entree);
    setEntries((courantes) => [
      ...courantes.filter(
        (item) =>
          item.date !== date || item.subcategoryId !== subcategoryId,
      ),
      entree,
    ]);
  }

  async function enregistrerCommentaire() {
    await dailyRepository.saveComment({ date, text: commentaire });
  }

  async function ajouterTracker() {
    if (!nomTracker.trim()) return;
    const tracker: Tracker = {
      id: nouvelId(),
      name: nomTracker.trim(),
      color: couleurTracker,
      order: trackers.length,
      active: true,
    };
    await trackerRepository.save(tracker);
    setNomTracker("");
    setTrackerSelectionne(tracker.id);
    setSousCategorieSelectionnee("");
    setAfficherFormTracker(false);
    await chargerDonnees();
  }

  async function modifierTrackerDetails(
    tracker: Tracker,
    modification: Partial<Pick<Tracker, "name" | "color" | "order">>,
  ) {
    if ("name" in modification && !modification.name?.trim()) return;
    await trackerRepository.save({ ...tracker, ...modification });
    await chargerDonnees();
  }

  async function supprimerTracker(tracker: Tracker) {
    const confirmation = window.confirm(
      `Supprimer ${tracker.name} et toutes ses saisies historiques ?`,
    );
    if (!confirmation) return;
    await trackerRepository.delete(tracker.id);
    setTrackerSelectionne("");
    await chargerDonnees();
  }

  async function ajouterSousCategorie() {
    if (!trackerSelectionne || !nomSousCategorie.trim()) return;
    const sousCategorie: Subcategory = {
      id: nouvelId(),
      trackerId: trackerSelectionne,
      name: nomSousCategorie.trim(),
      order:
        subcategories.filter((item) => item.trackerId === trackerSelectionne)
          .length,
      active: true,
    };
    await subcategoryRepository.save(sousCategorie);
    setNomSousCategorie("");
    setSousCategorieSelectionnee(sousCategorie.id);
    await chargerDonnees();
  }

  async function modifierSousCategorieDetails(
    sousCategorie: Subcategory,
    modification: Partial<Pick<Subcategory, "name" | "order">>,
  ) {
    if ("name" in modification && !modification.name?.trim()) return;
    await subcategoryRepository.save({
      ...sousCategorie,
      ...modification,
    });
    await chargerDonnees();
  }

  async function supprimerSousCategorie(sousCategorie: Subcategory) {
    const confirmation = window.confirm(
      `Supprimer ${sousCategorie.name} et toutes ses saisies historiques ?`,
    );
    if (!confirmation) return;
    await subcategoryRepository.delete(sousCategorie.id);
    if (sousCategorieSelectionnee === sousCategorie.id) {
      setSousCategorieSelectionnee("");
    }
    await chargerDonnees();
  }

  async function ajouterStatut(
    sousCategorieId = sousCategorieSelectionnee,
  ) {
    if (!sousCategorieId || !nomStatut.trim()) return;
    const statut: Status = {
      id: nouvelId(),
      subcategoryId: sousCategorieId,
      label: nomStatut.trim(),
      color: couleurStatut,
      order:
        statuses.filter(
          (item) => item.subcategoryId === sousCategorieId,
        ).length,
    };
    await statusRepository.save(statut);
    setNomStatut("");
    await chargerDonnees();
  }

  async function modifierStatut(
    statut: Status,
    modification: Partial<Pick<Status, "label" | "color" | "order">>,
  ) {
    if ("label" in modification && !modification.label?.trim()) return;
    await statusRepository.save({ ...statut, ...modification });
    await chargerDonnees();
  }

  async function reordonnerTrackers(
    sourceId: string,
    cibleId: string | "up" | "down",
  ) {
    const elements = trackersActifs.slice();
    const sourceIndex = elements.findIndex((item) => item.id === sourceId);
    if (sourceIndex < 0) return;
    const cibleIndex =
      cibleId === "up"
        ? sourceIndex - 1
        : cibleId === "down"
          ? sourceIndex + 1
          : elements.findIndex((item) => item.id === cibleId);
    if (cibleIndex < 0 || cibleIndex >= elements.length) return;
    [elements[sourceIndex], elements[cibleIndex]] = [
      elements[cibleIndex],
      elements[sourceIndex],
    ];
    await Promise.all(
      elements.map((tracker, index) =>
        trackerRepository.save({ ...tracker, order: index }),
      ),
    );
    await chargerDonnees();
  }

  async function reordonnerSousCategories(
    sourceId: string,
    cibleId: string | "up" | "down",
  ) {
    const trackerId = trackers.find(
      (item) => item.id === trackerDetailId,
    )?.id;
    const elements = subcategories
      .filter((item) => item.trackerId === trackerId)
      .sort((a, b) => a.order - b.order);
    const sourceIndex = elements.findIndex((item) => item.id === sourceId);
    if (sourceIndex < 0) return;
    const cibleIndex =
      cibleId === "up"
        ? sourceIndex - 1
        : cibleId === "down"
          ? sourceIndex + 1
          : elements.findIndex((item) => item.id === cibleId);
    if (cibleIndex < 0 || cibleIndex >= elements.length) return;
    [elements[sourceIndex], elements[cibleIndex]] = [
      elements[cibleIndex],
      elements[sourceIndex],
    ];
    await Promise.all(
      elements.map((item, index) =>
        subcategoryRepository.save({ ...item, order: index }),
      ),
    );
    await chargerDonnees();
  }

  async function reordonnerStatuts(
    subcategoryId: string,
    sourceId: string,
    cibleId: string | "up" | "down",
  ) {
    const elements = statuses
      .filter((item) => item.subcategoryId === subcategoryId)
      .sort((a, b) => a.order - b.order);
    const sourceIndex = elements.findIndex((item) => item.id === sourceId);
    if (sourceIndex < 0) return;
    const cibleIndex =
      cibleId === "up"
        ? sourceIndex - 1
        : cibleId === "down"
          ? sourceIndex + 1
          : elements.findIndex((item) => item.id === cibleId);
    if (cibleIndex < 0 || cibleIndex >= elements.length) return;
    [elements[sourceIndex], elements[cibleIndex]] = [
      elements[cibleIndex],
      elements[sourceIndex],
    ];
    await Promise.all(
      elements.map((item, index) =>
        statusRepository.save({ ...item, order: index }),
      ),
    );
    await chargerDonnees();
  }

  async function supprimerStatut(statut: Status) {
    const confirmation = window.confirm(
      `Supprimer le statut « ${statut.label} » ?`,
    );
    if (!confirmation) return;
    await statusRepository.delete(statut.id);
    await chargerDonnees();
  }

  async function exporter() {
    const exportation = await applicationDataRepository.exportAll();
    const blob = new Blob([JSON.stringify(exportation, null, 2)], {
      type: "application/json",
    });
    const lien = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = lien;
    a.download = `suivi-quotidien-${dateLocale()}.json`;
    a.click();
    URL.revokeObjectURL(lien);
  }

  async function importer(fichier: File) {
    const contenu = await fichier.text();
    const exportation = JSON.parse(contenu);
    if (!window.confirm("Remplacer les données locales par ce fichier ?")) return;
    await applicationDataRepository.importAll(exportation);
    await chargerDonnees();
  }

  async function activerRappel() {
    localStorage.setItem("heure-rappel", heureRappel);
    if ("Notification" in window) {
      await Notification.requestPermission();
    }
    const [heures, minutes] = heureRappel.split(":");
    setMessageSucces(`Rappel enregistré à ${heures} h ${minutes}`);
  }

  function formaterHeure(heure: string) {
    const [heures, minutes] = heure.split(":");
    return `${heures} h ${minutes}`;
  }

  return (
    <main className="app" data-direction="signaux">
      <header className="app-header">
        <div className="app-title-row">
          <h1>Suivi quotidien</h1>
          <span className="status-indicator" aria-label="Application locale">
            <Icon name="check" size={14} />
          </span>
        </div>
        <p className="human-date">
          {new Intl.DateTimeFormat("fr-FR", {
            weekday: "long",
            day: "numeric",
            month: "long",
          }).format(new Date())}
        </p>
      </header>

      {rappelVisible && (
        <aside className="reminder" role="status">
          <div>
            <strong>Il reste des éléments à compléter</strong>
            <span>Tu peux les renseigner quand tu le souhaites.</span>
          </div>
          <button type="button" onClick={() => setRappelVisible(false)}>
            Fermer
          </button>
        </aside>
      )}

      <nav aria-label="Navigation principale">
        {[
          ["aujourd-hui", "Aujourd'hui", "today"],
          ["calendrier", "Calendrier", "calendar"],
          ["synthese", "Synthèse", "chart"],
          ["configuration", "Réglages", "settings"],
        ].map(([cle, libelle, icone]) => (
          <button
            key={cle}
            type="button"
            className={onglet === cle ? "active" : ""}
            onClick={() => naviguerVersOnglet(cle as Onglet)}
            aria-current={onglet === cle ? "page" : undefined}
          >
            <Icon name={icone as "today" | "calendar" | "chart" | "settings"} />
            {libelle}
          </button>
        ))}
      </nav>

      {onglet === "aujourd-hui" && (
        <section>
          {chargementInitial && (
            <div className="data-state" role="status" aria-live="polite">
              <span className="loading-pulse" aria-hidden="true" />
              Chargement des données locales…
            </div>
          )}

          {!chargementInitial && erreurChargement && (
            <div className="data-state data-state--error" role="alert">
              <strong>{erreurChargement}</strong>
              <span>Vos données locales n'ont pas été remplacées.</span>
              <button type="button" onClick={() => void chargerDonnees(true)}>
                Réessayer
              </button>
            </div>
          )}

          {!chargementInitial && !erreurChargement && trackersActifs.length === 0 && (
            <div className="data-state">
              <strong>Aucun tracker actif</strong>
              <span>Créez un tracker pour commencer votre suivi quotidien.</span>
              <button type="button" onClick={() => naviguerVersOnglet("configuration")}>
                Configurer un tracker
              </button>
            </div>
          )}

          {!chargementInitial && !erreurChargement && trackersActifs.length > 0 && (
            <>
          <div className="section-heading">
            <div>
              <h2 className="date-title">
                {new Intl.DateTimeFormat("fr-FR", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                }).format(texteVersDate(date))}
              </h2>
              <p className="date-state">
                {etatDuJour === "complet"
                  ? "Jour complet"
                  : etatDuJour === "incomplet"
                    ? "À compléter"
                    : "Sans saisie"}
              </p>
            </div>
            <div className="date-controls">
              <button
                type="button"
                aria-label="Jour précédent"
                onClick={() =>
                  setDate(
                    dateVersTexte(
                      ajouterJours(texteVersDate(date || dateLocale()), -1),
                    ),
                  )
                }
              >
                <Icon name="previous" size={17} />
              </button>
              <label className="date-picker">
                <Icon name="calendar" size={18} />
                <span>Choisir une date</span>
                <input
                  aria-label="Date suivie"
                  type="date"
                  value={date}
                  onChange={(event) => {
                    if (event.target.value) setDate(event.target.value);
                  }}
                />
              </label>
              <button type="button" onClick={() => setDate(dateLocale())}>
                Aujourd'hui
              </button>
              <button
                type="button"
                aria-label="Jour suivant"
                onClick={() =>
                  setDate(
                    dateVersTexte(
                      ajouterJours(texteVersDate(date || dateLocale()), 1),
                    ),
                  )
                }
              >
                <Icon name="next" size={17} />
              </button>
            </div>
          </div>

          {trackersActifs.map((tracker) => {
            const sousCategoriesTracker = subcategories.filter(
              (item) => item.trackerId === tracker.id && item.active,
            );
            const trackerIncomplet =
              date <= dateLocale() &&
              sousCategoriesTracker.some(
                (item) => !gommettesDuJour.has(item.id),
              );
            const statutsPossibles = statuses
              .filter((statut) =>
                sousCategoriesTracker.some(
                  (item) => item.id === statut.subcategoryId,
                ),
              )
              .filter(
                (statut, index, tous) =>
                  tous.findIndex(
                    (candidate) => candidate.label === statut.label,
                  ) === index,
              );

            return (
              <article
                className="tracker"
                key={tracker.id}
                style={
                  {
                    "--tracker-color": tracker.color,
                  } as React.CSSProperties
                }
              >
                <div className="tracker-heading">
                  <h3>
                    {tracker.name}
                  </h3>
                  <div className="tracker-indicators">
                    {trackerIncomplet && (
                      <span
                        className="tracker-alert"
                        aria-label="Ce tracker reste à compléter"
                        title="À compléter"
                      >
                        <Icon name="alert" size={17} />
                      </span>
                    )}
                    <details className="status-helper">
                      <summary
                        aria-label={`Statuts possibles pour ${tracker.name}`}
                      >
                        <Icon name="help" size={17} />
                      </summary>
                      <div className="status-helper-list">
                        {statutsPossibles.map((statut) => (
                          <span key={statut.id}>
                            <i style={{ backgroundColor: statut.color }} />
                            {statut.label}
                          </span>
                        ))}
                      </div>
                    </details>
                  </div>
                </div>

                {sousCategoriesTracker.map((item) => {
                  const statutSelectionne = statutParId.get(
                    gommettesDuJour.get(item.id) ?? "",
                  );
                  return (
                    <div
                      className="subcategory"
                      key={item.id}
                      style={{
                        "--selected-status":
                          statutSelectionne?.color ?? "var(--surface)",
                      } as React.CSSProperties}
                    >
                      <span className="subcategory-name" title={item.name}>
                        {item.name}
                      </span>
                      <div
                        className="statuses"
                        aria-label={`Sous-catégorie ${item.order + 1}`}
                      >
                        {statuses
                          .filter((statut) => statut.subcategoryId === item.id)
                          .map((statut) => (
                            <StatusChip
                              key={statut.id}
                              label={statut.label}
                              color={statut.color}
                              hideLabel
                              selected={
                                gommettesDuJour.get(item.id) === statut.id
                              }
                              ariaLabel={`${item.name} : ${statut.label}`}
                              onClick={() =>
                                void choisirStatut(item.id, statut.id)
                              }
                            />
                          ))}
                      </div>
                    </div>
                  );
                })}
              </article>
            );
          })}

          <label className="comment">
            Commentaire du jour
            <textarea
              value={commentaire}
              maxLength={4000}
              onChange={(event) => setCommentaire(event.target.value)}
              onBlur={() => void enregistrerCommentaire()}
              placeholder="Une précision, une justification, une remarque..."
            />
            <small>{commentaire.length}/4000</small>
          </label>
            </>
          )}
        </section>
      )}

      {onglet === "calendrier" && (
        <section className="calendar-panel">
          <div className="calendar-toolbar">
            <div>
              <p className="eyebrow">Vue calendrier</p>
              <h2>
                {new Intl.DateTimeFormat("fr-FR", {
                  month: "long",
                  year: "numeric",
                }).format(dateCalendrier)}
              </h2>
            </div>
            <div className="segmented" aria-label="Période du calendrier">
              <button
                type="button"
                className={vueCalendrier === "mois" ? "active" : ""}
                aria-pressed={vueCalendrier === "mois"}
                onClick={() => setVueCalendrier("mois")}
              >
                Mois
              </button>
              <button
                type="button"
                className={vueCalendrier === "semaine" ? "active" : ""}
                aria-pressed={vueCalendrier === "semaine"}
                onClick={() => setVueCalendrier("semaine")}
              >
                Semaine
              </button>
            </div>
          </div>

          <div className="calendar-navigation">
            <button
              type="button"
              aria-label={
                vueCalendrier === "mois" ? "Mois précédent" : "Semaine précédente"
              }
              onClick={() =>
                setDateCalendrier((courante) =>
                  vueCalendrier === "mois"
                    ? new Date(
                        courante.getFullYear(),
                        courante.getMonth() - 1,
                        1,
                      )
                    : ajouterJours(courante, -7),
                )
              }
            >
              <Icon name="previous" />
            </button>
            <button
              type="button"
              onClick={() => setDateCalendrier(texteVersDate(dateLocale()))}
            >
              Aujourd'hui
            </button>
            <button
              type="button"
              aria-label={
                vueCalendrier === "mois" ? "Mois suivant" : "Semaine suivante"
              }
              onClick={() =>
                setDateCalendrier((courante) =>
                  vueCalendrier === "mois"
                    ? new Date(
                        courante.getFullYear(),
                        courante.getMonth() + 1,
                        1,
                      )
                    : ajouterJours(courante, 7),
                )
              }
            >
              <Icon name="next" />
            </button>
          </div>

          <div
            className={`calendar ${
              vueCalendrier === "semaine" ? "calendar-week" : ""
            }`}
          >
            {["L", "M", "M", "J", "V", "S", "D"].map((jour, index) => (
              <div className="weekday" key={`${jour}-${index}`}>
                {jour}
              </div>
            ))}
            {(vueCalendrier === "mois"
              ? construireJoursDuMois(
                  dateCalendrier.getFullYear(),
                  dateCalendrier.getMonth(),
                )
              : construireDatesDeSemaine(dateCalendrier)
            ).map((jour) => {
              const cle = dateVersTexte(jour);
              const estDansLeMois =
                jour.getMonth() === dateCalendrier.getMonth();
              const resume = resumeJour(cle);
              const estAujourdHui = cle === dateLocale();
              return (
                <button
                  type="button"
                  key={cle}
                  className={`day ${resume.etat} ${
                    !estDansLeMois ? "outside" : ""
                  } ${estAujourdHui ? "today" : ""}`}
                  aria-label={`${new Intl.DateTimeFormat("fr-FR", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  }).format(jour)} — ${etatAbregé(resume.etat)}${
                    resume.points.length
                      ? ` — ${resume.points.map((point) => point.label).join(", ")}`
                      : ""
                  }`}
                  onClick={() => {
                    setDate(cle);
                    naviguerVersOnglet("aujourd-hui");
                  }}
                >
                  <strong>{jour.getDate()}</strong>
                  <div className="day-dots" aria-hidden="true">
                    {resume.points.map((point) => (
                      <span
                        key={point.subcategoryId}
                        style={{ backgroundColor: point.color }}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="calendar-legend" aria-label="Légende des états">
            <span>
              <i className="calendar-legend__mark complet" aria-hidden="true" />
              Jour complet
            </span>
            <span>
              <i className="calendar-legend__mark incomplet" aria-hidden="true" />
              À compléter
            </span>
            <span>
              <i className="calendar-legend__mark sans-saisie" aria-hidden="true" />
              Aucune saisie
            </span>
          </div>

          <div className="calendar-help">
            <span>Les couleurs indiquent les statuts enregistrés.</span>
            <span>Ouvre un jour pour voir les libellés.</span>
          </div>
        </section>
      )}

      {onglet === "synthese" && (
        <section>
          <p className="eyebrow">Vue d'ensemble</p>
          <h2>Synthèse du mois</h2>
          <p className="period-label">
            Période analysée :{" "}
            {new Intl.DateTimeFormat("fr-FR", {
              month: "long",
              year: "numeric",
            }).format(new Date())}
          </p>
          <div className="summary">
            {(["complet", "incomplet"] as const).map((etat) => {
              const nombre = Array.from(
                {
                  length: Math.min(
                    nombreJoursMoisCourant(),
                    new Date().getDate(),
                  ),
                },
                (_, index) => index + 1,
              )
                .filter((jour) => {
                  const dateCourante = new Date();
                  dateCourante.setDate(jour);
                  const gommettes = new Map(
                    entries
                      .filter((item) => item.date === dateLocale(dateCourante))
                      .map((item) => [item.subcategoryId, item.statusId]),
                  );
                  if (gommettes.size === 0) return false;
                  return calculerEtatJour(
                    sousCategoriesActives.map((item) => item.id),
                    gommettes,
                  ) === etat;
                }).length;
              return (
                <article key={etat}>
                  <strong>{nombre}</strong>
                  <span>
                    {etat === "complet"
                      ? "jours complets"
                      : "jours incomplets"}
                  </span>
                </article>
              );
            })}
          </div>

          <h3>Vue par tracker</h3>
          <label className="tracker-select">
            Tracker
            <select
              value={trackerSelectionne}
              onChange={(event) => setTrackerSelectionne(event.target.value)}
            >
              <option value="">Choisir un tracker</option>
              {trackersActifs.map((tracker) => (
                <option value={tracker.id} key={tracker.id}>
                  {tracker.name}
                </option>
              ))}
            </select>
          </label>
          {trackerSelectionne && (
            <div className="tracker-summary">
              {subcategories
                .filter((item) => item.trackerId === trackerSelectionne)
                .map((item) => (
                  <article key={item.id}>
                    <h4>{item.name}</h4>
                    {statuses
                      .filter((statut) => statut.subcategoryId === item.id)
                      .map((statut) => {
                        const nombre = entries.filter((entree) => {
                          const mois = dateLocale(new Date()).slice(0, 7);
                          return (
                            entree.subcategoryId === item.id &&
                            entree.statusId === statut.id &&
                            entree.date.startsWith(mois)
                          );
                        }).length;
                        return (
                          <div key={statut.id}>
                            <span
                              className="status-dot"
                              style={{ backgroundColor: statut.color }}
                            />
                            {statut.label} : <strong>{nombre}</strong>
                          </div>
                        );
                      })}
                  </article>
                ))}
            </div>
          )}
          {entries.length === 0 && (
            <div className="data-state" role="status">
              <strong>Aucun statut enregistré</strong>
              <span>Renseignez une journée pour commencer la synthèse.</span>
              <button type="button" onClick={() => naviguerVersOnglet("aujourd-hui")}>
                Aller à Aujourd'hui
              </button>
            </div>
          )}
        </section>
      )}

      {onglet === "configuration" && (
        <section>
          <div className="configuration-header">
            <div>
              <p className="eyebrow">
                {vueConfiguration === "reglages"
                  ? "Préférences"
                  : trackerDetailId
                    ? "Détail du tracker"
                    : "Configuration"}
              </p>
              <h2>
                {vueConfiguration === "reglages"
                  ? "Réglages"
                  : trackerDetailId
                    ? trackers.find((item) => item.id === trackerDetailId)?.name
                    : "Mes trackers"}
              </h2>
            </div>
            {vueConfiguration === "suivi" && trackerDetailId ? (
              <div className="configuration-actions">
                <button type="button" onClick={revenirALaListeTrackers}>
                  Retour
                </button>
                <button
                  type="button"
                  onClick={() => setVueConfiguration("reglages")}
                >
                  Réglages
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setVueConfiguration((courante) =>
                    courante === "suivi" ? "reglages" : "suivi",
                  )
                }
              >
                {vueConfiguration === "suivi" ? "Réglages" : "Configuration"}
              </button>
            )}
          </div>

          {vueConfiguration === "suivi" && !trackerDetailId && (
            <>
              <div className="configuration-toolbar">
                <button
                  type="button"
                  className="primary-action"
                  onClick={() => setAfficherFormTracker((courant) => !courant)}
                >
                  {afficherFormTracker ? "Fermer" : "Nouveau tracker"}
                </button>
              </div>

              {afficherFormTracker && (
                <div className="settings-group new-tracker-form">
                  <h3>Nouveau tracker</h3>
                  <div className="form-row">
                    <input
                      aria-label="Nom du nouveau tracker"
                      value={nomTracker}
                      onChange={(event) => setNomTracker(event.target.value)}
                      placeholder="Nom"
                    />
                    <input
                      aria-label="Couleur du tracker"
                      type="color"
                      value={couleurTracker}
                      onChange={(event) => setCouleurTracker(event.target.value)}
                    />
                    <button type="button" onClick={() => void ajouterTracker()}>
                      Créer
                    </button>
                  </div>
                </div>
              )}

              <div className="tracker-list" aria-label="Trackers configurables">
                {trackersActifs.map((tracker) => (
                  <div
                    key={tracker.id}
                    className="tracker-list-item"
                    style={{ "--tracker-color": tracker.color } as React.CSSProperties}
                    draggable
                    onDragStart={() => setElementDeplaceId(tracker.id)}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={() => {
                      if (elementDeplaceId && elementDeplaceId !== tracker.id) {
                        void reordonnerTrackers(elementDeplaceId, tracker.id);
                      }
                    }}
                  >
                    <button
                      type="button"
                      className="tracker-list-main"
                      onClick={() => ouvrirDetailTracker(tracker.id)}
                    >
                      {tracker.name}
                    </button>
                    <div className="reorder-actions">
                      <button
                        type="button"
                        aria-label={`Monter ${tracker.name}`}
                        onClick={() => void reordonnerTrackers(tracker.id, "up")}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        aria-label={`Descendre ${tracker.name}`}
                        onClick={() => void reordonnerTrackers(tracker.id, "down")}
                      >
                        ↓
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {vueConfiguration === "suivi" &&
            trackerDetailId &&
            (() => {
              const trackerActuel = trackers.find(
                (item) => item.id === trackerDetailId,
              );
              if (trackerActuel === undefined) return null;
              const sousCategoriesActuelles = subcategories
                .filter((item) => item.trackerId === trackerActuel.id)
                .sort((a, b) => a.order - b.order);
              const sousCategorieActuelle =
                sousCategoriesActuelles.find(
                  (item) => item.id === sousCategorieSelectionnee,
                ) ?? sousCategoriesActuelles[0];
              const statutsActuels = statuses
                .filter(
                  (statut) =>
                    statut.subcategoryId === sousCategorieActuelle?.id,
                )
                .sort((a, b) => a.order - b.order);

              return (
                <div
                  className="tracker-detail"
                  style={
                    {
                      "--tracker-color": trackerActuel.color,
                    } as React.CSSProperties
                  }
                >
                  <div className="tracker-detail-heading">
                    <input
                      aria-label="Nom du tracker"
                      value={trackerActuel.name}
                      onChange={(event) =>
                        void modifierTrackerDetails(trackerActuel, {
                          name: event.target.value,
                        })
                      }
                    />
                    <input
                      aria-label="Couleur du tracker"
                      type="color"
                      value={trackerActuel.color}
                      onChange={(event) =>
                        void modifierTrackerDetails(trackerActuel, {
                          color: event.target.value,
                        })
                      }
                    />
                    <button
                      type="button"
                      className="danger-action"
                      onClick={() => void supprimerTracker(trackerActuel)}
                    >
                      Supprimer
                    </button>
                  </div>

                  <section className="configuration-block">
                    <div className="editor-section-heading">
                      <h3>Sous-catégories</h3>
                      <span>{sousCategoriesActuelles.length}</span>
                    </div>
                    <div className="form-row">
                      <input
                        aria-label="Nom de la sous-catégorie"
                        value={nomSousCategorie}
                        onChange={(event) =>
                          setNomSousCategorie(event.target.value)
                        }
                        placeholder="Nouvelle sous-catégorie"
                      />
                      <button
                        type="button"
                        onClick={() => void ajouterSousCategorie()}
                      >
                        Ajouter
                      </button>
                    </div>
                    <div className="configuration-list">
                      {sousCategoriesActuelles.map((item) => (
                        <div
                          key={item.id}
                          className={`configuration-list-item ${
                            sousCategorieActuelle?.id === item.id
                              ? "selected"
                              : ""
                          }`}
                          draggable
                          onDragStart={() => setElementDeplaceId(item.id)}
                          onDragOver={(event) => event.preventDefault()}
                          onDrop={() => {
                            if (
                              elementDeplaceId &&
                              elementDeplaceId !== item.id
                            ) {
                              void reordonnerSousCategories(
                                elementDeplaceId,
                                item.id,
                              );
                            }
                          }}
                        >
                          <input
                            aria-label={`Nom de ${item.name}`}
                            value={item.name}
                            onChange={(event) =>
                              void modifierSousCategorieDetails(item, {
                                name: event.target.value,
                              })
                            }
                            onClick={() => setSousCategorieSelectionnee(item.id)}
                          />
                          <div className="reorder-actions">
                            <button
                              type="button"
                              aria-label={`Monter ${item.name}`}
                              onClick={() =>
                                void reordonnerSousCategories(item.id, "up")
                              }
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              aria-label={`Descendre ${item.name}`}
                              onClick={() =>
                                void reordonnerSousCategories(item.id, "down")
                              }
                            >
                              ↓
                            </button>
                          </div>
                          <button
                            type="button"
                            className="danger-action"
                            onClick={() => void supprimerSousCategorie(item)}
                          >
                            Supprimer
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>

                  {sousCategorieActuelle && (
                    <section className="configuration-block">
                      <div className="editor-section-heading">
                        <h3>Statuts de {sousCategorieActuelle.name}</h3>
                        <span>{statutsActuels.length}</span>
                      </div>
                      <div className="form-row">
                        <input
                          aria-label="Libellé du nouveau statut"
                          value={nomStatut}
                          onChange={(event) => setNomStatut(event.target.value)}
                          placeholder="Nouveau statut"
                        />
                        <input
                          aria-label="Couleur du nouveau statut"
                          type="color"
                          value={couleurStatut}
                          onChange={(event) =>
                            setCouleurStatut(event.target.value)
                          }
                        />
                        <button
                          type="button"
                          onClick={() =>
                            void ajouterStatut(sousCategorieActuelle.id)
                          }
                        >
                          Ajouter
                        </button>
                      </div>
                      <div className="configuration-list">
                        {statutsActuels.map((statut) => (
                          <div
                            key={statut.id}
                            className="configuration-list-item"
                            draggable
                            onDragStart={() => setElementDeplaceId(statut.id)}
                            onDragOver={(event) => event.preventDefault()}
                            onDrop={() => {
                              if (
                                elementDeplaceId &&
                                elementDeplaceId !== statut.id
                              ) {
                                void reordonnerStatuts(
                                  sousCategorieActuelle.id,
                                  elementDeplaceId,
                                  statut.id,
                                );
                              }
                            }}
                          >
                            <input
                              aria-label={`Libellé du statut ${statut.label}`}
                              value={statut.label}
                              onChange={(event) =>
                                void modifierStatut(statut, {
                                  label: event.target.value,
                                })
                              }
                            />
                            <input
                              aria-label={`Couleur du statut ${statut.label}`}
                              type="color"
                              value={statut.color}
                              onChange={(event) =>
                                void modifierStatut(statut, {
                                  color: event.target.value,
                                })
                              }
                            />
                            <div className="reorder-actions">
                              <button
                                type="button"
                                aria-label={`Monter ${statut.label}`}
                                onClick={() =>
                                  void reordonnerStatuts(
                                    sousCategorieActuelle.id,
                                    statut.id,
                                    "up",
                                  )
                                }
                              >
                                ↑
                              </button>
                              <button
                                type="button"
                                aria-label={`Descendre ${statut.label}`}
                                onClick={() =>
                                  void reordonnerStatuts(
                                    sousCategorieActuelle.id,
                                    statut.id,
                                    "down",
                                  )
                                }
                              >
                                ↓
                              </button>
                            </div>
                            <button
                              type="button"
                              className="danger-action"
                              onClick={() => void supprimerStatut(statut)}
                            >
                              Supprimer
                            </button>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              );
            })()}

          {vueConfiguration === "reglages" && (
            <>
              {messageSucces && (
                <div className="settings-feedback" role="status">
                  {messageSucces}
                </div>
              )}
              <div className="settings-group">
                <h3>Apparence</h3>
                <div className="setting-row">
                  <div>
                    <strong>Mode sombre</strong>
                    <span>Contraste élevé pour les environnements peu éclairés.</span>
                  </div>
                  <button
                    type="button"
                    className={modeSombre ? "toggle active" : "toggle"}
                    role="switch"
                    aria-checked={modeSombre}
                    aria-label="Mode sombre"
                    onClick={() => setModeSombre((courant) => !courant)}
                  >
                    <span />
                  </button>
                </div>
              </div>

              <div className="settings-group">
                <h3>Rappels</h3>
                <div className="form-row">
                  <input
                    aria-label="Heure du rappel"
                    type="time"
                    value={heureRappel}
                    onChange={(event) => setHeureRappel(event.target.value)}
                  />
                  <button type="button" onClick={() => void activerRappel()}>
                    Enregistrer
                  </button>
                </div>
                <p className="hint">
                  Heure actuelle : {formaterHeure(heureRappel)}
                </p>
              </div>

              <div className="settings-group">
                <h3>Données locales</h3>
                <div className="form-row">
                  <button type="button" onClick={() => void exporter()}>
                    Exporter JSON
                  </button>
                  <label className="file-button">
                    Importer JSON
                    <input
                      type="file"
                      accept=".json,application/json"
                      onChange={(event) => {
                        const fichier = event.target.files?.[0];
                        if (fichier) void importer(fichier);
                      }}
                    />
                  </label>
                </div>
              </div>
            </>
          )}
        </section>
      )}

      {onglet === "configuration" && trackerDetailId === "__legacy-never" && (
        <section>
          <div className="configuration-header">
            <div>
              <p className="eyebrow">
                {vueConfiguration === "suivi"
                  ? "Configuration"
                  : "Préférences"}
              </p>
              <h2>
                {vueConfiguration === "suivi"
                  ? "Mes trackers"
                  : "Réglages"}
              </h2>
            </div>
            <button
              type="button"
              onClick={() =>
                setVueConfiguration((courante) =>
                  courante === "suivi" ? "reglages" : "suivi",
                )
              }
            >
              {vueConfiguration === "suivi" ? "Réglages" : "Configuration"}
            </button>
          </div>

          {vueConfiguration === "suivi" ? (
            <>
              <div className="configuration-toolbar">
                <button
                  type="button"
                  className="primary-action"
                  onClick={() => setAfficherFormTracker((courant) => !courant)}
                >
                  {afficherFormTracker ? "Fermer" : "Nouveau tracker"}
                </button>
              </div>

              {afficherFormTracker && (
                <div className="settings-group new-tracker-form">
                  <h3>Nouveau tracker</h3>
                  <div className="form-row">
                    <input
                      aria-label="Nom du nouveau tracker"
                      value={nomTracker}
                      onChange={(event) => setNomTracker(event.target.value)}
                      placeholder="Nom"
                    />
                    <input
                      aria-label="Couleur du tracker"
                      type="color"
                      value={couleurTracker}
                      onChange={(event) =>
                        setCouleurTracker(event.target.value)
                      }
                    />
                    <button type="button" onClick={() => void ajouterTracker()}>
                      Créer
                    </button>
                  </div>
                </div>
              )}

              <div className="tracker-picker" aria-label="Choisir un tracker">
                {trackersActifs.map((tracker) => (
                  <button
                    type="button"
                    key={tracker.id}
                    className={
                      trackerSelectionne === tracker.id ? "active" : ""
                    }
                    style={
                      {
                        "--tracker-color": tracker.color,
                      } as React.CSSProperties
                    }
                    onClick={() => {
                      setTrackerSelectionne(tracker.id);
                      setSousCategorieSelectionnee(
                        subcategories.find(
                          (item) => item.trackerId === tracker.id,
                        )?.id ?? "",
                      );
                    }}
                  >
                    <span />
                    {tracker.name}
                  </button>
                ))}
              </div>

              {trackerSelectionne &&
                (() => {
                  const trackerActuel = trackers.find(
                    (tracker) => tracker.id === trackerSelectionne,
                  );
                  if (!trackerActuel) return null;
                  const trackerCourant = trackerActuel!;
                  const sousCategoriesActuelles = subcategories
                    .filter((item) => item.trackerId === trackerCourant.id)
                    .sort((a, b) => a.order - b.order);
                  return (
                    <div
                      className="tracker-editor"
                      style={
                        {
                          "--tracker-color": trackerCourant.color,
                        } as React.CSSProperties
                      }
                    >
                      <div className="tracker-editor-header">
                        <div className="tracker-editor-name">
                          <input
                            aria-label="Nom du tracker"
                            value={trackerCourant.name}
                            onChange={(event) =>
                              void modifierTrackerDetails(trackerCourant, {
                                name: event.target.value,
                              })
                            }
                          />
                          <input
                            aria-label="Couleur du tracker"
                            type="color"
                            value={trackerCourant.color}
                            onChange={(event) =>
                              void modifierTrackerDetails(trackerCourant, {
                                color: event.target.value,
                              })
                            }
                          />
                        </div>
                        <button
                          type="button"
                          className="danger-action"
                          onClick={() => void supprimerTracker(trackerCourant)}
                        >
                          Supprimer
                        </button>
                      </div>

                      <div className="editor-section">
                        <div className="editor-section-heading">
                          <h3>Sous-catégories</h3>
                          <span>
                            {sousCategoriesActuelles.length} élément
                            {sousCategoriesActuelles.length > 1 ? "s" : ""}
                          </span>
                        </div>
                        <div className="form-row">
                          <input
                            aria-label="Nom de la sous-catégorie"
                            value={nomSousCategorie}
                            onChange={(event) =>
                              setNomSousCategorie(event.target.value)
                            }
                            placeholder="Nouvelle sous-catégorie"
                          />
                          <button
                            type="button"
                            onClick={() => void ajouterSousCategorie()}
                          >
                            Ajouter
                          </button>
                        </div>

                        <div className="subcategory-editor">
                          {sousCategoriesActuelles.map((item) => (
                            <article
                              key={item.id}
                              className={
                                sousCategorieSelectionnee === item.id
                                  ? "selected"
                                  : ""
                              }
                              onClick={() =>
                                setSousCategorieSelectionnee(item.id)
                              }
                            >
                              <div className="subcategory-editor-heading">
                                <input
                                  aria-label={`Nom de ${item.name}`}
                                  value={item.name}
                                  onClick={(event) => event.stopPropagation()}
                                  onChange={(event) =>
                                    void modifierSousCategorieDetails(item, {
                                      name: event.target.value,
                                    })
                                  }
                                />
                                <label>
                                  Ordre
                                  <input
                                    aria-label={`Ordre de ${item.name}`}
                                    type="number"
                                    min="0"
                                    value={item.order}
                                    onClick={(event) => event.stopPropagation()}
                                    onChange={(event) =>
                                      void modifierSousCategorieDetails(item, {
                                        order: Number(event.target.value),
                                      })
                                    }
                                  />
                                </label>
                                <button
                                  type="button"
                                  aria-label={`Supprimer ${item.name}`}
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    void supprimerSousCategorie(item);
                                  }}
                                >
                                  Supprimer
                                </button>
                              </div>

                              {sousCategorieSelectionnee === item.id && (
                                <div className="status-editor">
                                  <div className="status-editor-heading">
                                    <h4>Statuts</h4>
                                    <span>Ordre affiché</span>
                                  </div>
                                  {statuses
                                    .filter(
                                      (statut) =>
                                        statut.subcategoryId === item.id,
                                    )
                                    .sort((a, b) => a.order - b.order)
                                    .map((statut) => (
                                      <article key={statut.id}>
                                        <input
                                          aria-label={`Libellé du statut ${statut.label}`}
                                          value={statut.label}
                                          onChange={(event) =>
                                            void modifierStatut(statut, {
                                              label: event.target.value,
                                            })
                                          }
                                        />
                                        <input
                                          aria-label={`Couleur du statut ${statut.label}`}
                                          type="color"
                                          value={statut.color}
                                          onChange={(event) =>
                                            void modifierStatut(statut, {
                                              color: event.target.value,
                                            })
                                          }
                                        />
                                        <label>
                                          Ordre
                                          <input
                                            aria-label={`Ordre du statut ${statut.label}`}
                                            type="number"
                                            min="0"
                                            value={statut.order}
                                            onChange={(event) =>
                                              void modifierStatut(statut, {
                                                order: Number(
                                                  event.target.value,
                                                ),
                                              })
                                            }
                                          />
                                        </label>
                                        <button
                                          type="button"
                                          aria-label={`Supprimer ${statut.label}`}
                                          onClick={() =>
                                            void supprimerStatut(statut)
                                          }
                                        >
                                          Supprimer
                                        </button>
                                      </article>
                                    ))}
                                  <div className="form-row">
                                    <input
                                      aria-label="Libellé du nouveau statut"
                                      value={nomStatut}
                                      onChange={(event) =>
                                        setNomStatut(event.target.value)
                                      }
                                      placeholder="Nouveau statut"
                                    />
                                    <input
                                      aria-label="Couleur du nouveau statut"
                                      type="color"
                                      value={couleurStatut}
                                      onChange={(event) =>
                                        setCouleurStatut(event.target.value)
                                      }
                                    />
                                    <button
                                      type="button"
                                      onClick={() => void ajouterStatut(item.id)}
                                    >
                                      Ajouter
                                    </button>
                                  </div>
                                </div>
                              )}
                            </article>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}
            </>
          ) : (
            <>
              {messageSucces && (
                <div className="settings-feedback" role="status">
                  {messageSucces}
                </div>
              )}
              <div className="settings-group">
                <h3>Apparence</h3>
                <div className="setting-row">
                  <div>
                    <strong>Mode sombre</strong>
                    <span>Contraste élevé pour les environnements peu éclairés.</span>
                  </div>
                  <button
                    type="button"
                    className={modeSombre ? "toggle active" : "toggle"}
                    role="switch"
                    aria-checked={modeSombre}
                    aria-label="Mode sombre"
                    onClick={() => setModeSombre((courant) => !courant)}
                  >
                    <span />
                  </button>
                </div>
              </div>

              <div className="settings-group">
                <h3>Rappels</h3>
                <div className="form-row">
                  <input
                    aria-label="Heure du rappel"
                    type="time"
                    value={heureRappel}
                    onChange={(event) => setHeureRappel(event.target.value)}
                  />
                  <button type="button" onClick={() => void activerRappel()}>
                    Enregistrer
                  </button>
                </div>
                <p className="hint">
                  Heure actuelle : {formaterHeure(heureRappel)}
                </p>
                <p className="hint">
                  Les notifications PWA peuvent être limitées par Chrome/Android.
                  Le rappel visible reste disponible dans l'application.
                </p>
              </div>

              <div className="settings-group">
                <h3>Données locales</h3>
                <div className="form-row">
                  <button type="button" onClick={() => void exporter()}>
                    Exporter JSON
                  </button>
                  <label className="file-button">
                    Importer JSON
                    <input
                      type="file"
                      accept=".json,application/json"
                      onChange={(event) => {
                        const fichier = event.target.files?.[0];
                        if (fichier) void importer(fichier);
                      }}
                    />
                  </label>
                </div>
              </div>
            </>
          )}
        </section>
      )}
    </main>
  );
}
