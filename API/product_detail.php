<?php
 header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
require 'setup.php';

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

$id=$_GET['id'];
$sql = "SELECT * FROM products where id=$id";
$result = $conn->query($sql);
if($result) {
  $data = $result->fetch_assoc();
  if($data) {
  $data['response'] = "success";
  } else {
    $data = ['response' => 'error', 'message' => 'Product not found.'];
  }
} else if ($conn->errno) {
  $data['response'] = "error";
  $data['message'] = $conn->error;
}

echo json_encode($data);
$conn->close();
?>
