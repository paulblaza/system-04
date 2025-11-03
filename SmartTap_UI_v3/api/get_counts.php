<?php
header('Content-Type: application/json');
require_once __DIR__.'/db_connect.php';
$students = $pdo->query("SELECT COUNT(*) FROM student_tbl")->fetchColumn();
$logs = $pdo->query("SELECT COUNT(*) FROM attendance_tbl")->fetchColumn();
$users = $pdo->query("SELECT COUNT(*) FROM users_tbl")->fetchColumn();
echo json_encode(['success'=>true,'students'=>$students,'logs'=>$logs,'users'=>$users]);
