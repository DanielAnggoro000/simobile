<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
require 'setup.php';

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

extract($_POST);
$stmt = $conn->prepare(
  "INSERT INTO products (name, category, buyPrice, sellPrice, stock, imgUrl) VALUES (?, ?, ?, ?, ?, ?)"
);

$stmt->bind_param("ssddis", $name, $category, $buyPrice, $sellPrice, $stock, $imgUrl);
if ($stmt->execute()) {
  $arr = ["result" => "success"];
} else {
  $arr = ["result" => "error", "message" => "Gagal insert data"];
}
echo json_encode($arr);
$stmt->close();
$conn->close();
?>