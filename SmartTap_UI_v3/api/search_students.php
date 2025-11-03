<?php
header('Content-Type: application/json');
require_once __DIR__.'/db_connect.php';
$q = '%' . ($_GET['q'] ?? '') . '%';
$section = $_GET['section'] ?? '';
if ($section) {
  $stmt = $pdo->prepare("SELECT stud_id, stud_number, stud_firstname, stud_lastname, stud_classification, stud_photo FROM student_tbl WHERE (stud_number LIKE ? OR stud_firstname LIKE ? OR stud_lastname LIKE ?) AND stud_classification = ? ORDER BY stud_number");
  $stmt->execute([$q,$q,$q,$section]);
} else {
  $stmt = $pdo->prepare("SELECT stud_id, stud_number, stud_firstname, stud_lastname, stud_classification, stud_photo FROM student_tbl WHERE (stud_number LIKE ? OR stud_firstname LIKE ? OR stud_lastname LIKE ?) ORDER BY stud_number");
  $stmt->execute([$q,$q,$q]);
}
$rows = $stmt->fetchAll();
$students = array_map(function($r){
  return [
    'stud_id'=>$r['stud_id'],
    'stud_number'=>$r['stud_number'],
    'full_name'=>$r['stud_firstname'].' '.$r['stud_lastname'],
    'stud_classification'=>$r['stud_classification'],
    'photo'=> $r['stud_photo'] ? '/SmartTap_UI_v3/photos/'.$r['stud_photo'] : '/SmartTap_UI_v3/photos/default.jpg'
  ];
}, $rows);
echo json_encode(['success'=>true,'students'=>$students]);
