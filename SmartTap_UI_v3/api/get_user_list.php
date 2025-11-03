<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db_connect.php';
$stmt = $pdo->query("SELECT user_id, username, role, full_name FROM users_tbl ORDER BY role, username");
$rows = $stmt->fetchAll();
echo json_encode(['success'=>true,'users'=>$rows]);
