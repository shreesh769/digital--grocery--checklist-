
<?php

header('Content-Type: application/json; charset=utf-8');

$file = __DIR__ . '/../database/catalogue.json';

if (!file_exists($file)) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Product catalogue not found'
    ]);
    exit;
}

$catalogue = json_decode(file_get_contents($file), true);

if (!is_array($catalogue)) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Invalid product catalogue'
    ]);
    exit;
}

$products = [];
$id = 1;

foreach ($catalogue as $category => $items) {
    foreach ($items as $item) {
        $products[] = [
            'id' => $id++,
            'category' => $category,
            'name' => $item[0],
            'brand_examples' => $item[1],
            'icon' => $item[2],
            'unit' => $item[3]
        ];
    }
}

echo json_encode([
    'ok' => true,
    'products' => $products
], JSON_UNESCAPED_UNICODE);
