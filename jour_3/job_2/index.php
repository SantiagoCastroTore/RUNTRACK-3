<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>Arc-en-ciel Puzzle</title>
  <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
  <style>
    body { font-family: Arial, sans-serif; text-align: center; }
    #rainbow { margin: 20px; }
    #rainbow img { width: 100px; margin: 2px; }
    #message { font-size: 20px; font-weight: bold; margin-top: 20px; }
    .win { color: green; }
    .lose { color: red; }
    button { margin: 10px; padding: 8px 15px; }
  </style>
</head>
<body>

  <h2>Puzzle Arc-en-ciel </h2>
  
  <div id="rainbow">
    <img src="arc1.png" data-order="1">
    <img src="arc2.png" data-order="2">
    <img src="arc3.png" data-order="3">
    <img src="arc4.png" data-order="4">
    <img src="arc5.png" data-order="5">
    <img src="arc6.png" data-order="6">
  </div>

  <button id="shuffle">Mélanger</button>
  <button id="check">Vérifier</button>

  <div id="message"></div>

  <script src="app.js"></script>
</body>
</html>
