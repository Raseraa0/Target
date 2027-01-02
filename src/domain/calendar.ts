export function texteVersDate(texte: string): Date {
  const [annee, mois, jour] = texte.split("-").map(Number);
  return new Date(annee, mois - 1, jour);
}

export function dateVersTexte(date: Date): string {
  const annee = date.getFullYear();
  const mois = String(date.getMonth() + 1).padStart(2, "0");
  const jour = String(date.getDate()).padStart(2, "0");
  return `${annee}-${mois}-${jour}`;
}

export function ajouterJours(date: Date, nombre: number): Date {
  const nouvelleDate = new Date(date);
  nouvelleDate.setDate(nouvelleDate.getDate() + nombre);
  return nouvelleDate;
}

export function debutDeSemaine(date: Date): Date {
  const jourSemaine = (date.getDay() + 6) % 7;
  return ajouterJours(date, -jourSemaine);
}

export function construireDatesDeSemaine(date: Date): Date[] {
  const debut = debutDeSemaine(date);
  return Array.from({ length: 7 }, (_, index) =>
    ajouterJours(debut, index),
  );
}

export function construireJoursDuMois(annee: number, mois: number): Date[] {
  const premierJour = new Date(annee, mois, 1);
  const premierJourVisible = debutDeSemaine(premierJour);
  return Array.from({ length: 42 }, (_, index) =>
    ajouterJours(premierJourVisible, index),
  );
}
