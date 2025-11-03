<?php
header('Content-Type: application/json');
require_once __DIR__.'/db_connect.php';
$in = json_decode(file_get_contents('php://input'), true);
if (!$in || empty($in['username']) || empty($in['password']) || empty($in['role'])) {
  echo json_encode(['success'=>false,'message'=>'Missing fields']); exit;
}
try {
  $stmt = $pdo->prepare("INSERT INTO users_tbl (username,password,role,full_name) VALUES (?,MD5(?),?,?)");
  $stmt->execute([$in['username'],$in['password'],$in['role'],$in['full_name'] ?? '']);
  echo json_encode(['success'=>true,'user_id'=>$pdo->lastInsertId()]);
} catch (PDOException $e) {
  echo json_encode(['success'=>false,'message'=>$e->getMessage()]);
}
