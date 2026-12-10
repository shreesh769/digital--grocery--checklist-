
<?php

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode([
        'ok' => true,
        'stock' => []
    ]);
    exit;
}

http_response_code(503);

echo json_encode([
    'ok' => false,
    'error' => 'Stock reporting is disabled in demonstration mode.'
]);
