<?php
// api/add_student.php
header('Content-Type: application/json');
require_once __DIR__.'/db_connect.php';
$input = json_decode(file_get_contents('php://input'), true);
if (!$input || empty($input['stud_number']) || empty($input['stud_firstname']) || empty($input['stud_lastname'])) {
  echo json_encode(['success'=>false,'message'=>'Missing required fields']); exit;
}
try {
  $stmt = $pdo->prepare("INSERT INTO student_tbl (stud_number, stud_firstname, stud_middlename, stud_lastname, stud_email, stud_contact, stud_guardian, stud_guardian_contact, stud_classification) VALUES (:num, :fn, :mn, :ln, :em, :ct, :gd, :gc, :cl)");
  $stmt->execute([
    'num'=>$input['stud_number'],'fn'=>$input['stud_firstname'],'mn'=>$input['stud_middlename'] ?? '',
    'ln'=>$input['stud_lastname'],'em'=>$input['stud_email'] ?? '','ct'=>$input['stud_contact'] ?? '',
    'gd'=>$input['stud_guardian'] ?? '','gc'=>$input['stud_guardian_contact'] ?? '','cl'=>$input['stud_classification'] ?? ''
  ]);
  echo json_encode(['success'=>true,'stud_id'=>$pdo->lastInsertId()]);
} catch (PDOException $e) {
  echo json_encode(['success'=>false,'message'=>$e->getMessage()]);
}
