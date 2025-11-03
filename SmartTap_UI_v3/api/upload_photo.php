<?php
// api/upload_photo.php
header('Content-Type: application/json');
require_once __DIR__.'/db_connect.php';

if (!isset($_POST['stud_id']) || !isset($_FILES['photo'])) {
  echo json_encode(['success'=>false,'message'=>'Missing parameters']); exit;
}
$stud_id = (int)$_POST['stud_id'];
$file = $_FILES['photo'];

if ($file['error'] !== UPLOAD_ERR_OK) {
  echo json_encode(['success'=>false,'message'=>'Upload error']); exit;
}

$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
if (!in_array($ext, ['jpg','jpeg','png','gif'])) {
  echo json_encode(['success'=>false,'message'=>'Invalid file type']); exit;
}

$newName = uniqid('stud_').'.'.$ext;
$dest = __DIR__.'/../photos/'.$newName;
if (!move_uploaded_file($file['tmp_name'], $dest)) {
  echo json_encode(['success'=>false,'message'=>'Failed to save file']); exit;
}

$pdo->prepare("UPDATE student_tbl SET stud_photo = ? WHERE stud_id = ?")->execute([$newName, $stud_id]);
echo json_encode(['success'=>true,'photo'=>'/SmartTap_v3/photos/'.$newName,'stud_id'=>$stud_id]);
