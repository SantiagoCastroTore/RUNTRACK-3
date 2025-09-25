
function joursfree(d) {
    
     let date = new Date(d) 
     let annee = date.getFullYear();
     let month = String(date.getMonth()+1).padStart(2,0);
     let day = String(date.getDate()).padStart(2, 0);

     const jours = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
     const jourNom = jours[date.getDay()];
    

    let dateStr = String (annee + "-" + month + "-" + day);
    let joursferies = ["2020-01-01", "2020-01-06", "2020-04-10"];
  for (let i = 0; i < joursferies.length; i++) {
    if (joursferies[i] == dateStr){
    
       console.log("jour ferie");
   
   
    }
 }

  }
    
    console.log(joursfree("2020-01-01"))   