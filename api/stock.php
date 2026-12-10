<?php
require __DIR__.'/bootstrap.php';
try {
 if($_SERVER['REQUEST_METHOD']==='GET'){
  $sql="SELECT s.product_id,s.status,s.note,s.created_at FROM stock_reports s JOIN (SELECT product_id,MAX(id) latest_id FROM stock_reports GROUP BY product_id) x ON x.latest_id=s.id";
  out(['ok'=>true,'stock'=>db()->query($sql)->fetchAll()]);
 }
 if($_SERVER['REQUEST_METHOD']!=='POST') out(['ok'=>false,'error'=>'Method not allowed'],405);
 $b=body(); $id=filter_var($b['product_id']??null,FILTER_VALIDATE_INT);
 $status=$b['status']??''; $note=substr(trim((string)($b['note']??'')),0,255);
 if(!$id||!in_array($status,['available','out_of_stock'],true)) out(['ok'=>false,'error'=>'Invalid product or status'],422);
 $q=db()->prepare('SELECT id FROM products WHERE id=? AND is_active=1');$q->execute([$id]);
 if(!$q->fetch()) out(['ok'=>false,'error'=>'Product not found'],404);
 $q=db()->prepare('INSERT INTO stock_reports(product_id,status,note) VALUES(?,?,?)');$q->execute([$id,$status,$note?:null]);
 out(['ok'=>true,'message'=>'Stock report saved']);
} catch(Throwable $e) { out(['ok'=>false,'error'=>'Could not save report. Check database configuration.'],500); }
