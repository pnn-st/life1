<?php
include 'db.php';

$type = $_GET['type'] ?? '';
if (!in_array($type, ['in_bound', 'out_bound'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid type']);
    exit;
}

// ✅ กรองวันที่ให้แน่ใจว่า fromdate มีข้อมูลและถูกฟอร์แมต
$sql = "
    SELECT 
        YEAR(STR_TO_DATE(fromdate, '%d/%m/%Y')) AS from_year,
        students.year AS class_year,
        country,
        COUNT(*) as total
    FROM students
    WHERE type = ?
      AND fromdate IS NOT NULL
      AND fromdate != ''
      AND STR_TO_DATE(fromdate, '%d/%m/%Y') IS NOT NULL
    GROUP BY from_year, class_year, country
    ORDER BY from_year ASC, class_year ASC
";

$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $type);
$stmt->execute();
$result = $stmt->get_result();

$raw = [];      // [Year 1][2023] = 5
$details = [];  // [Year 1][2023][Japan] = 3
$years = [];
$levels = [];

while ($row = $result->fetch_assoc()) {
    $year = (int) $row['from_year'];
    if ($year <= 0)
        continue;

    $class = 'Year ' . $row['class_year'];
    $country = $row['country'];
    $count = (int) $row['total'];

    $raw[$class][$year] = ($raw[$class][$year] ?? 0) + $count;
    $details[$class][$year][$country] = $count;

    if (!in_array($year, $years))
        $years[] = $year;
    if (!in_array($class, $levels))
        $levels[] = $class;
}

// ✅ กรองปีและชั้นปีที่ไม่มีข้อมูล
$years = array_values(array_filter($years, function ($y) use ($raw) {
    foreach ($raw as $classData) {
        if (!empty($classData[$y]))
            return true;
    }
    return false;
}));

$levels = array_values(array_filter($levels, function ($class) use ($years, $raw) {
    foreach ($years as $y) {
        if (!empty($raw[$class][$y]))
            return true;
    }
    return false;
}));

sort($years);
sort($levels);

$datasets = [];
$colors = ['#4e79a7', '#f28e2b', '#e15759', '#76b7b2', '#59a14f', '#edc949', '#af7aa1', '#ff9da7'];

foreach ($levels as $i => $class) {
    $data = [];
    $detailPerYear = [];

    foreach ($years as $y) {
        $data[] = $raw[$class][$y] ?? 0;
        $detailPerYear[$y] = $details[$class][$y] ?? null;
    }

    $datasets[] = [
        'label' => $class,
        'backgroundColor' => $colors[$i % count($colors)],
        'data' => $data,
        'details' => $detailPerYear
    ];
}

echo json_encode([
    'labels' => $years,
    'datasets' => $datasets
]);
