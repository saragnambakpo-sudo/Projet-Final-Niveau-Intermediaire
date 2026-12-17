<?php
// Traitement du formulaire de contact

// 1. Accès direct (pas un envoi de formulaire) : retour à la page de contact
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../contact.html');
    exit;
}

// 2. Récupération des champs
$nom     = trim($_POST['nom'] ?? '');
$email   = trim($_POST['email'] ?? '');
$objet   = trim($_POST['objet'] ?? '');
$message = trim($_POST['message'] ?? '');

// 3. Validation côté serveur (celle du navigateur peut être contournée)
$objetsAutorises = ['proposition', 'collaboration', 'autre'];

if (
    mb_strlen($nom) < 2 || mb_strlen($nom) > 100 ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 150 ||
    !in_array($objet, $objetsAutorises, true) ||
    mb_strlen($message) < 10 || mb_strlen($message) > 2000
) {
    header('Location: ../contact.html?error=1');
    exit;
}

// 4. Enregistrement dans la base
try {
    require __DIR__ . '/../config.php'; // crée la connexion $pdo

    $sql  = "INSERT INTO messages (nom, email, objet, message) VALUES (?, ?, ?, ?)";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([$nom, $email, $objet, $message]);

    header('Location: ../contact.html?success=1');
    exit;
} catch (PDOException $e) {
    // L'erreur va dans le journal du serveur, jamais à l'écran du visiteur
    error_log('Formulaire de contact : ' . $e->getMessage());
    header('Location: ../contact.html?error=1');
    exit;
}