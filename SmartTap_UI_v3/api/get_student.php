<?php
header('Content-Type: application/json');
require_once __DIR__.'/db_connect.php';
$sn = $_GET['stud_number'] ?? '';
if (!$sn) { echo json_encode(['success'=>false,'message'=>'Missing student number']); exit; }
$stmt = $pdo->prepare("SELECT * FROM student_tbl WHERE stud_number=? LIMIT 1");
$stmt->execute([$sn]);
$s = $stmt->fetch();
if (!$s) { echo json_encode(['success'=>false,'message'=>'Not found']); exit; }
$s['photo'] = $s['stud_photo'] ? '/SmartTap_UI_v3/photos/'.$s['stud_photo'] : '/SmartTap_UI_v3/photos/default.jpg';
echo json_encode(['success'=>true,'student'=>$s]);
