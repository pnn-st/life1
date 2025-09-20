<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL); // Keep this for debugging on dev environment

header('Content-Type: application/json');
require 'db.php'; // Include your database connection file

// Ensure the request method is PUT (or POST if you're simulating PUT)
if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    echo json_encode(["status" => "error", "message" => "Invalid request method. Expected PUT."]);
    exit;
}

// Get the raw POST data (for PUT requests, data comes via php://input)
$data = json_decode(file_get_contents("php://input"), true);

// Check if data was received and decoded successfully
if (!$data) {
    echo json_encode(["status" => "error", "message" => "Invalid or empty input data."]);
    exit;
}

// --- START: Robust data existence check ---
// This ensures all expected fields are present in the incoming JSON data.
// If any are missing, a proper JSON error is returned.
$required_fields = [
    'id', 'Name', 'studentId', 'email', 'phone', 'major', 'year', 'adviser',
    'funder', 'project', 'budget', 'country', 'university', 'residence',
    'passportNumber', 'fromDate', 'toDate', 'details'
];

foreach ($required_fields as $field) {
    if (!isset($data[$field])) {
        // Return a JSON error if a required field is missing
        echo json_encode(["status" => "error", "message" => "Missing data for field: '" . $field . "'. Please check your JavaScript data submission."]);
        exit;
    }
}
// --- END: Robust data existence check ---

// Extract data from the received JSON
$id = $data['id'];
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


// Prepare the UPDATE SQL statement
$stmt = $conn->prepare("UPDATE students SET
    Name = ?,
    studentId = ?,
    email = ?,
    phone = ?,
    major = ?,
    year = ?,
    adviser = ?,
    funder = ?,
    project = ?,
    budget = ?,
    country = ?,
    university = ?,
    residence = ?,
    passportNumber = ?,
    fromDate = ?,
    toDate = ?,
    details = ?
WHERE id = ?");

// Check if prepare() failed. This could happen if column names are incorrect.
if ($stmt === false) {
    echo json_encode(["status" => "error", "message" => "SQL Prepare failed: " . $conn->error]);
    exit();
}

// Bind parameters for the UPDATE statement
// 17 's' for the columns + 1 'i' for the ID. Ensure 'i' is correct for your ID column type.
$stmt->bind_param(
    "sssssssssssssssssi",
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
    $details,
    $id
);

// Execute the statement
if ($stmt->execute()) {
    if ($stmt->affected_rows > 0) {
        echo json_encode(["status" => "success", "message" => "Student updated successfully!"]);
    } else {
        // No rows affected, might mean the ID was not found or no changes were made
        echo json_encode(["status" => "error", "message" => "No student found with the provided ID, or no changes were detected."]);
    }
} else {
    // Return specific SQL execution error
    echo json_encode(["status" => "error", "message" => "SQL Execute failed: " . $stmt->error]);
}

$stmt->close();
$conn->close();

?>
