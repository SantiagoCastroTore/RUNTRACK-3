<?php
require 'cone.php'; // incluimos la conexión

//  utilizamos la variable cone donde se realizo mi conexion para lanzar un query 
$result = $cone->query("SELECT * FROM utilisateurs");

$tab = [];
if ($result) {
    // me permite recorrer toda la informacion que hay dentro de mi row
    while($row = $result->fetch_assoc()) {
       $tab [] = $row; 
       
    }
}

$tabr =  json_encode($tab);
echo  $tabr;

$cone->close();
