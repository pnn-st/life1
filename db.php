<?php


$host = 'db';
$user = 'root';
$pass = '0968081458St!';
$dbname = 'studentdb';

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
