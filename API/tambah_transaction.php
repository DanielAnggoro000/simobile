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
  "INSERT INTO transactions (kode_transaksi, totalPrice, atasNama) VALUES (?, ?, ?)"
);

$stmt->bind_param("sis", $kode_transaksi, $totalPrice, $atasNama);
if ($stmt->execute()) {
  $arr = ["result" => "success", "id" => $stmt->insert_id];
} else {
  $arr = ["result" => "error", "message" => "Gagal menyimpan transaksi"];
}
echo json_encode($arr);
$stmt->close();
$conn->close();
?>