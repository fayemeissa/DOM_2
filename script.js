// On attend que le HTML soit complètement chargé
document.addEventListener("DOMContentLoaded", function () {
  // On récupère la boîte de couleur et le bouton
  var colorBox = document.getElementById("color-box");
  var changeColorBtn = document.getElementById("change-color-btn");

  // Fonction qui génère une couleur aléatoire en hexadécimal
  // Exemple de résultat : "#A3F24B"
  function getRandomColor() {
    var letters = "0123456789ABCDEF";
    var color = "#";

    // On construit une couleur avec 6 caractères
    for (var i = 0; i < 6; i++) {
      var randomIndex = Math.floor(Math.random() * 16); // nombre entre 0 et 15
      color = color + letters[randomIndex];
    }

    return color;
  }

  // Quand on clique sur le bouton
  changeColorBtn.addEventListener("click", function () {
    // On génère une nouvelle couleur
    var newColor = getRandomColor();

    // On applique cette couleur à l’arrière-plan de la boîte
    colorBox.style.backgroundColor = newColor;
  });
});