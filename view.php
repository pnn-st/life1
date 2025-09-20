<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json');
require 'db.php';

$type = $_GET['type'] ?? null;
$where = $type ? "WHERE type = ?" : "";

// Explicitly select all columns needed, including fromDate and toDate
$sql = "SELECT id, type, Name, studentId, email, phone, major, year, adviser, funder, project, budget, country, university, residence, passportNumber, fromDate, toDate, details FROM students $where ORDER BY id DESC";
$stmt = $conn->prepare($sql);

if ($type) {
    $stmt->bind_param("s", $type);
}

$stmt->execute();
$result = $stmt->get_result();

if (!$result) {
    echo json_encode([
        "status" => "error",
        "message" => $stmt->error
    ]);
    exit;
}

$students = [];
while ($row = $result->fetch_assoc()) {
    // DO NOT force $row['type'] = $type; - The 'type' should come from the DB column itself.
    $students[] = $row;
}

echo json_encode([
    "status" => "success",
    "students" => $students
]);
?>