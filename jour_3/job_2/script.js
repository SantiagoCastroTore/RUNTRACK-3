$(document).ready(function(){

  // Hacemos que las piezas se puedan arrastrar
  $("#pieces img").draggable({
    helper: "clone",
    revert: "invalid"
  });

  // Zona donde se sueltan las piezas
  $("#zone").droppable({
    accept: "#pieces img",
    drop: function(event, ui){
      // Cuando se suelta, clonamos y lo agregamos a la zona
      let nuevo = $(ui.draggable).clone();
      $(this).append(nuevo);

      // Hacemos que las piezas dentro de zone sean ordenables
      $("#zone").sortable();
    }
  });

  // Botón para verificar el orden
  $("#check").click(function(){
    let correcto = true;
    let piezas = $("#zone img");

    if(piezas.length < 6){
      $("#message").text("Vous avez perdu !").css("color", "red");
      return;
    }

    piezas.each(function(index){
      if($(this).data("order") != index+1){
        correcto = false;
      }
    });

    if(correcto){
      $("#message").text("Vous avez gagné !").css("color", "green");
    } else {
      $("#message").text("Vous avez perdu !").css("color", "red");
    }
  });

});