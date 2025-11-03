<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db_connect.php';
$stmt = $pdo->query("SELECT * FROM device_tbl ORDER BY device_id DESC");
echo json_encode(['success'=>true,'devices'=>$stmt->fetchAll()]);
