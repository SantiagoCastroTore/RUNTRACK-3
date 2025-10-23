<?php
$host = "localhost";
$user = "root";
$password = "";
$bdo = "utilisateurs";

$cone = new mysqli($host, $user, $password, $bdo);

if ($cone->connect_error) {
    die("Conexion Failed " . $cone->connect_error);
} else {
}
?>
