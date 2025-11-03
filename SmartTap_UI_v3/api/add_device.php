<?php
header('Content-Type: application/json');
require_once __DIR__.'/db_connect.php';
$in = json_decode(file_get_contents('php://input'), true);
if (!$in || empty($in['device_name'])) { echo json_encode(['success'=>false,'message'=>'Missing name']); exit; }
$stmt = $pdo->prepare("INSERT INTO device_tbl (device_name, device_type, location) VALUES (?, ?, ?)");
$stmt->execute([$in['device_name'], $in['device_type'] ?? '', $in['location'] ?? '']);
echo json_encode(['success'=>true,'device_id'=>$pdo->lastInsertId()]);
