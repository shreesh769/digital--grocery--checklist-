<?php
require __DIR__.'/bootstrap.php';
try {
 $rows=db()->query("SELECT id,category,name,brand_examples,icon,unit FROM products WHERE is_active=1 ORDER BY category,name")->fetchAll();
 out(['ok'=>true,'products'=>$rows]);
} catch(Throwable $e) { out(['ok'=>false,'error'=>'Database unavailable. Check config.php and import SQL files.'],500); }
