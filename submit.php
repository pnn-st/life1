<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json');
require 'db.php';

$data = json_decode(file_get_contents("php://input"), true);
if (!$data) {
    echo json_encode(["status" => "error", "message" => "Invalid input"]);
    exit;
}

$type = $data['type'];
$Name = $data['Name'];
$studentId = $data['studentId'];
$email = $data['email'];
$phone = $data['phone'];
$major = $data['major'];
$year = $data['year'];
$adviser = $data['adviser'];
$funder = $data['funder'];
$project = $data['project'];
$budget = $data['budget'];
$country = $data['country'];
$university = $data['university'];
$residence = $data['residence'];
$passportNumber = $data['passportNumber'];
$fromDate = $data['fromDate'];
$toDate = $data['toDate'];
$details = $data['details'];


// *******************************************************************
// FIX START: Ensure all counts match (18 columns, 18 placeholders, 18 's' types, 18 variables)
// *******************************************************************
$stmt = $conn->prepare("INSERT INTO students (type, Name, studentId, email, phone, major, year, adviser, funder, project, budget, country, university, residence, passportNumber, fromDate, toDate, details)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"); // NOW 18 placeholders (removed one '?' from your original code)

$stmt->bind_param(
    "ssssssssssssssssss", // NOW 18 's' characters (removed one 's' from your original code)
    $type,
    $Name,
    $studentId,
    $email,
    $phone,
    $major,
    $year,
    $adviser,
    $funder,
    $project,
    $budget,
    $country,
    $university,
    $residence,
    $passportNumber,
    $fromDate,
    $toDate,
    $details
);
// *******************************************************************
// FIX END
// *******************************************************************

if ($stmt->execute()) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "message" => $stmt->error]);
}

$stmt->close();
$conn->close();
?>
