$(document).ready(function () {
  $("#button").click(function () {
    $("p").show("slow"); 
  });

  // Bouton "cacher"
  $("#buttond").click(function () {
    $("p").hide("1000"); 
  });
});
