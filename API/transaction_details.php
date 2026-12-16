<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
require 'setup.php';

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
$sqlTransaksi = "SELECT * FROM transactions WHERE id = ?";
$sqlDetail = "SELECT
    td.id_produk,
    td.jumlah,
    td.harga_satuan,
    td.subtotal,
    p.name FROM transaction_details td LEFT JOIN products p ON td.id_produk = p.id
    WHERE td.id_transaksi = ?";
$stmt = $conn->prepare($sqlTransaksi);
$stmt->bind_param("i", $_GET['id']);
$stmt->execute();
$result = $stmt->get_result();
$data = array();
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $data[0] = $row;
        $data['result'] = 'success';
    }
} else {
    $data = ['result' => 'error', 'message' => 'Gagal menemukan transaksi'];
}
$stmt = $conn->prepare($sqlDetail);
$stmt->bind_param("i", $_GET['id']);
$stmt->execute();
$result = $stmt->get_result();
$data[0]['items'] = array();
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $data[0]['items'][] = $row;
    }
} else {
    $data['messageDetail'] = 'Gagal mengambil detail barang transaksi';
}
echo json_encode($data);
$conn->close();
?>