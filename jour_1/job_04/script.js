function bisextile(annee) {
  if (annee % 4 == 0) {
    return "C'est un annee bisextile   " + annee;
  } else {
    return "Ce n'est pas un annee bisextile   " + annee;
  }
}
bisextile();
