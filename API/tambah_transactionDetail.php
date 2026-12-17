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
  "SELECT sellPrice FROM products WHERE id = ?"
);
$stmt->bind_param("i", $id_produk);
$stmt->execute();
if($result = $stmt->get_result()->fetch_assoc()) {
  $harga_satuan = $result['sellPrice'];
  $subtotal = $harga_satuan * $jumlah;
}

$stmt = $conn->prepare(
  "INSERT INTO transaction_details (id_transaksi, id_produk, jumlah, harga_satuan, subtotal) VALUES (?, ?, ?, ?, ?)"
);

$stmt->bind_param("iiidd", $id_transaksi, $id_produk, $jumlah, $harga_satuan, $subtotal);
if ($stmt->execute()) {
  $arr = ["resultInsert" => "success"];
} else {
  $arr = ["result" => "error", "errorInsert" => "Gagal insert detail transaksi"];
}

$stmt = $conn->prepare(
  "UPDATE products SET stock=stock-? WHERE id=?"
);
$stmt->bind_param("ii", $jumlah, $id_produk);
if ($stmt->execute()) {
  $arr = ["resultUpdate" => "success"];
} else {
  $arr = ["result" => "error", "errorUpdate" => "Gagal mengurangi stock"];
}

echo json_encode($arr);
$stmt->close();
$conn->close();
?>