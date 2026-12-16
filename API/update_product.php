<?php
 header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
require 'setup.php';

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

extract($_POST);
$stmt = $conn->prepare("UPDATE products SET name=?, category=?, buyPrice=?, sellPrice=?, stock=?, imgUrl=? WHERE id=?");

$stmt->bind_param("ssddisi", $name, $category, $buyPrice, $sellPrice, $stock, $imgUrl, $id);
if ($stmt->execute()) {
  $arr = ["result" => "success"];
} 
else {
  $arr = ["result" => "error", "message" => "Gagal update data"];
}
echo json_encode($arr);
$stmt->close();
$conn->close();


