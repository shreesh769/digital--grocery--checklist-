<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=300');
$file = __DIR__ . '/../database/catalogue.json';
if (!is_file($file)) { http_response_code(500); echo json_encode(['ok'=>false,'error'=>'Catalogue file is missing']); exit; }
$data = json_decode(file_get_contents($file), true);
if (!is_array($data)) { http_response_code(500); echo json_encode(['ok'=>false,'error'=>'Catalogue data is invalid']); exit; }
echo json_encode(['ok'=>true,'products'=>$data], JSON_UNESCAPED_UNICODE);
