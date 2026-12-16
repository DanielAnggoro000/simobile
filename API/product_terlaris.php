<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
require 'setup.php';

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}
$sql = "SELECT td.id_produk, p.name, SUM(jumlah) AS jumlahTerjual 
FROM transaction_details td LEFT JOIN products p ON td.id_produk = p.id
GROUP BY id_produk ORDER BY jumlahTerjual DESC";
$result = $conn->query($sql);
$data = array();
if ($result->num_rows > 0) {
  // while ($data = $result->fetch_assoc()) {
  //     $data[] = $row;
  // }
  $data['produkTerlaris'] = $result->fetch_assoc();
} else {
  $data['errorTerlaris'] = $conn->error;
}

$sqlJumlahTransaksi = "SELECT COUNT(*) AS jumlahTransaksi FROM transactions WHERE DATE(tanggal) = CURDATE()";
$resultTransaksi = $conn->query($sqlJumlahTransaksi);
if ($resultTransaksi && $resultTransaksi->num_rows > 0) {
  $data['jumlahTransaksi'] = $resultTransaksi->fetch_assoc();
} else {
  $data['jumlahTransaksi'] = ["jumlahTransaksi" => "0"];
  if (!$resultTransaksi) {
    $data['errorTransaksi'] = $conn->error;
  }
}

$sqlJumlahProduk = "SELECT COUNT(*) AS jumlahProduk FROM products";
$resultProduct = $conn->query($sqlJumlahProduk);
if ($resultProduct && $resultProduct->num_rows > 0) {
  $data['jumlahProduk'] = $resultProduct->fetch_assoc();
} else {
  $data['jumlahProduk'] = ["jumlahProduk" => "0"];
  if (!$resultProduct) {
    $data['errorProduk'] = $conn->error;
  }
}

echo json_encode($data);
$conn->close();
?>