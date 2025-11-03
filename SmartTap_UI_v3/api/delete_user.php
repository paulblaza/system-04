<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db_connect.php';
$in = json_decode(file_get_contents('php://input'), true);
$id = (int)($in['user_id'] ?? 0);
if (!$id) { echo json_encode(['success'=>false,'message'=>'Missing user id']); exit; }
$pdo->prepare("DELETE FROM users_tbl WHERE user_id=?")->execute([$id]);
echo json_encode(['success'=>true]);
