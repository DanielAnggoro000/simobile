-- phpMyAdmin SQL Dump
-- version 5.2.1deb3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Dec 16, 2026 at 02:04 PM
-- Server version: 8.0.46-0ubuntu0.24.04.6
-- PHP Version: 8.3.6

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `hybrid_160424020`
--

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int NOT NULL,
  `name` varchar(255) NOT NULL,
  `category` varchar(100) NOT NULL,
  `buyPrice` decimal(12,2) NOT NULL,
  `sellPrice` decimal(12,2) NOT NULL,
  `stock` int NOT NULL DEFAULT '0',
  `imgUrl` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `category`, `buyPrice`, `sellPrice`, `stock`, `imgUrl`) VALUES
(1, 'Beras Premium Ramos 5kg', 'Sembako', 65000.00, 70000.00, 25, 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/100/MTA-184823821/setra_ramos_beras_premium_befood_setra_ramos_5_kg_full01_nuf51wld.webp'),
(2, 'Minyak Goreng Bimoli 2L', 'Sembako', 34000.00, 38000.00, 30, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXn7ji0qd8Kb90oURdtpyKDpxXCF7GF2XEG1K_zk9rr3XB9SFNcRUxFQL8&s=10'),
(3, 'Gula Pasir Putih 1kg', 'Sembako', 15500.00, 17500.00, 40, 'https://coreimages.lottemart.co.id/ord/06/0e962f7f-ce6e-4122-be5f-b83367916812.jpeg'),
(4, 'Indomie Goreng Original', 'Makanan Instan', 2800.00, 3500.00, 120, 'https://www.indomie.co.id/Content/Product/Category/indomie-goreng.jpg'),
(5, 'Sunlight Sabun Pencuci Piring 755ml', 'Kebersihan', 15000.00, 18000.00, 25, 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//102/MTA-47285229/unilever_sunlight_755ml_full00.jpg'),
(6, 'Gas Elpiji 3kg', 'Rumah Tangga', 18000.00, 21000.00, 10, 'https://siplah.blibli.com/data/images/SMMB-0005-00113/71c73d90-31b2-43d0-a292-ef71f51c7dbf.jpeg'),
(7, 'Kecap Manis Bango 550ml', 'Bumbu', 22000.00, 25500.00, 18, 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/MTA-5851719/bango_bango-ref-kecap---550-ml--_full01.jpg'),
(8, 'Tolak Angin Cair (1 Kotak isi 12)', 'Kesehatan', 38000.00, 44000.00, 12, 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//98/MTA-7753544/sidomuncul_sidomuncul_tolak_angin_-1_box-_full01_qnqrjbtn.jpg'),
(9, 'Molto Pewangi Pakaian 780ml', 'Kebersihan', 14000.00, 17000.00, 22, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnmgKr6yeLamsd0dNocBW-Fyy9JH34nS_ap9wYdPZX8dRitELbzrAnSJdm&s=10'),
(10, 'Roma Kelapa Biskuit 300g', 'Snack', 8500.00, 10500.00, 30, 'https://c.alfagift.id/product/1/1_A10160000601_20220317102027482_base.jpg'),
(13, 'dadawdwazzzz', 'dadawda', 12.01, 112.00, 11111, 'https://ubaya.fun/hybrid/160424020/uas/images/dadawdwazzzz.png'),
(15, 'halo', 'halo', 5000.00, 10000.00, 1, '');

-- --------------------------------------------------------

--
-- Table structure for table `transactions`
--

CREATE TABLE `transactions` (
  `id` int UNSIGNED NOT NULL,
  `kode_transaksi` varchar(255) NOT NULL,
  `tanggal` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `totalPrice` decimal(12,2) NOT NULL DEFAULT '0.00',
  `atasNama` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `transactions`
--

INSERT INTO `transactions` (`id`, `kode_transaksi`, `tanggal`, `totalPrice`, `atasNama`) VALUES
(1, 'PX-202612010001', '2026-12-01 13:29:22', 70000.00, 'Wowo'),
(6, 'PX-1797263491776', '2026-12-14 15:51:34', 108000.00, 'duar'),
(7, 'PX-1797264182663', '2026-12-14 16:03:05', 114000.00, 'halo'),
(8, 'PX-1797265456868', '2026-12-14 16:24:19', 70000.00, 'awok'),
(9, 'PX-1797267214876', '2026-12-14 16:53:37', 265000.00, 'owy'),
(10, 'PX-1797268677658', '2026-12-14 17:18:00', 10000.00, 'tes'),
(11, 'PX-1797272982892', '2026-12-14 18:29:45', 70000.00, 'tes2'),
(12, 'PX-1797273240147', '2026-12-14 18:34:02', 38000.00, 'ab'),
(13, 'PX-1797274578256', '2026-12-14 18:56:20', 3500.00, 'p'),
(14, 'PX-1797411538141', '2026-12-16 08:58:59', 184500.00, ''),
(15, 'PX-1797411559460', '2026-12-16 08:59:20', 0.00, ''),
(16, 'PX-1797411611785', '2026-12-16 09:00:12', 70000.00, 'rama'),
(17, 'PX-1797411613589', '2026-12-16 09:00:14', 0.00, 'rama'),
(18, 'PX-1797424475557', '2026-12-16 12:34:39', 70000.00, 'jojo'),
(19, 'PX-1797425114108', '2026-12-16 12:45:15', 114000.00, 'rama'),
(20, 'PX-1797425118539', '2026-12-16 12:45:19', 0.00, 'rama'),
(21, 'PX-1797429330341', '2026-12-16 13:55:34', 70000.00, 'emerson');

-- --------------------------------------------------------

--
-- Table structure for table `transaction_details`
--

CREATE TABLE `transaction_details` (
  `id` int UNSIGNED NOT NULL,
  `id_transaksi` int UNSIGNED NOT NULL,
  `id_produk` int UNSIGNED NOT NULL,
  `jumlah` int UNSIGNED NOT NULL,
  `harga_satuan` decimal(12,2) NOT NULL,
  `subtotal` decimal(12,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `transaction_details`
--

INSERT INTO `transaction_details` (`id`, `id_transaksi`, `id_produk`, `jumlah`, `harga_satuan`, `subtotal`) VALUES
(1, 1, 1, 1, 70000.00, 70000.00),
(3, 6, 1, 1, 70000.00, 70000.00),
(4, 6, 2, 1, 38000.00, 38000.00),
(5, 7, 2, 3, 38000.00, 114000.00),
(6, 8, 1, 1, 70000.00, 70000.00),
(7, 9, 1, 1, 70000.00, 70000.00),
(8, 9, 2, 1, 38000.00, 38000.00),
(9, 9, 4, 1, 3500.00, 3500.00),
(10, 9, 3, 1, 17500.00, 17500.00),
(11, 9, 5, 1, 18000.00, 18000.00),
(12, 9, 6, 1, 21000.00, 21000.00),
(13, 9, 8, 1, 44000.00, 44000.00),
(14, 9, 7, 1, 25500.00, 25500.00),
(15, 9, 10, 1, 10500.00, 10500.00),
(16, 9, 9, 1, 17000.00, 17000.00),
(17, 10, 15, 1, 10000.00, 10000.00),
(18, 11, 1, 1, 70000.00, 70000.00),
(19, 12, 2, 1, 38000.00, 38000.00),
(20, 13, 4, 1, 3500.00, 3500.00),
(21, 14, 1, 2, 70000.00, 140000.00),
(22, 14, 10, 1, 10500.00, 10500.00),
(23, 14, 9, 2, 17000.00, 34000.00),
(24, 15, 10, 1, 10500.00, 10500.00),
(25, 15, 9, 2, 17000.00, 34000.00),
(26, 15, 1, 2, 70000.00, 140000.00),
(27, 16, 1, 1, 70000.00, 70000.00),
(28, 17, 1, 1, 70000.00, 70000.00),
(29, 18, 1, 1, 70000.00, 70000.00),
(30, 19, 2, 3, 38000.00, 114000.00),
(31, 20, 2, 3, 38000.00, 114000.00),
(32, 21, 1, 1, 70000.00, 70000.00);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `transactions`
--
ALTER TABLE `transactions`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `transaction_details`
--
ALTER TABLE `transaction_details`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_detil_transaksi` (`id_transaksi`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `transactions`
--
ALTER TABLE `transactions`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `transaction_details`
--
ALTER TABLE `transaction_details`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=33;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `transaction_details`
--
ALTER TABLE `transaction_details`
  ADD CONSTRAINT `fk_detil_transaksi` FOREIGN KEY (`id_transaksi`) REFERENCES `transactions` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
