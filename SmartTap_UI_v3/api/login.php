<?php
// api/login.php
session_start();
header('Content-Type: application/json');
require_once __DIR__.'/db_connect.php';

$input = json_decode(file_get_contents('php://input'), true);
if (!$input || empty($input['username']) || empty($input['password'])) {
  echo json_encode(['success'=>false, 'message'=>'Missing credentials']); exit;
}

$username = $input['username'];
$password = md5($input['password']); // matches sample SQL; use password_hash in production

$stmt = $pdo->prepare("SELECT user_id, username, role, full_name FROM users_tbl WHERE username=:u AND password=:p LIMIT 1");
$stmt->execute(['u'=>$username,'p'=>$password]);
$user = $stmt->fetch();

if ($user) {
  $_SESSION['user'] = $user;
  echo json_encode(['success'=>true,'user'=>$user]);
} else {
  echo json_encode(['success'=>false,'message'=>'Invalid credentials']);
}
