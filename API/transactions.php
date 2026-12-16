<?php
 header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
require 'setup.php';

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}
$sql = "SELECT * FROM transactions";
$result = $conn->query($sql);
$data = array();
if ($result->num_rows > 0) {
    $data['transactions'] = array();
    while ($row = $result->fetch_assoc()) {
        $data['transactions'][] = $row;
    }
    $data['result'] = 'success';
} else {
    $data['result'] = 'error';
    $data['message'] = 'Gagal mengambil data transaksi';
}
echo json_encode($data);
$conn->close();
?>
