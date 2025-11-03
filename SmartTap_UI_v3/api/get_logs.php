<?php
header('Content-Type: application/json');
require_once __DIR__.'/db_connect.php';
$limit = (int)($_GET['limit'] ?? 50);
$stmt = $pdo->prepare("SELECT a.*, s.stud_number, s.stud_firstname, s.stud_lastname FROM attendance_tbl a JOIN student_tbl s ON a.att_stud_id = s.stud_id ORDER BY a.att_id DESC LIMIT ?");
$stmt->execute([$limit]);
$logs = [];
while ($r = $stmt->fetch()) {
  $logs[] = [
    'att_id'=>$r['att_id'],
    'student_number'=>$r['stud_number'],
    'student_name'=>$r['stud_firstname'].' '.$r['stud_lastname'],
    'direction'=>$r['direction'],
    'timestamp'=>$r['att_date'].' '.$r['att_time']
  ];
}
echo json_encode(['success'=>true,'logs'=>$logs]);
