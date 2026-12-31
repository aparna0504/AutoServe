-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Oct 21, 2026 at 09:00 AM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `vsms_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `technician_id` int(11) DEFAULT NULL,
  `vehicle_id` int(11) NOT NULL,
  `service_type` varchar(100) NOT NULL,
  `booking_date` date NOT NULL,
  `time_slot` varchar(20) NOT NULL,
  `notes` text DEFAULT NULL,
  `status` enum('Pending','In Progress','Completed','Cancelled') NOT NULL DEFAULT 'Pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `total_amount` decimal(10,2) DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `bookings`
--

INSERT INTO `bookings` (`id`, `user_id`, `technician_id`, `vehicle_id`, `service_type`, `booking_date`, `time_slot`, `notes`, `status`, `created_at`, `total_amount`) VALUES
(4, 8, NULL, 4, 'AC Service', '2026-08-17', '02:00 PM', 'AC belt os loose', 'Completed', '2026-08-15 16:44:11', 200.00),
(5, 9, NULL, 5, 'Oil & Filter Change', '2026-08-19', '04:00 PM', 'Change oil', 'Completed', '2026-08-17 06:44:25', 300.00),
(6, 8, NULL, 4, 'Tyre Rotation', '2026-08-19', '11:00 AM', 'Change tyre', 'Cancelled', '2026-08-18 03:47:35', 500.00),
(7, 8, NULL, 4, 'Brake Inspection', '2026-08-20', '02:00 PM', '', 'Completed', '2026-08-18 04:18:08', 32700.00),
(14, 8, 1, 4, 'AC Service', '2026-09-10', '04:00 PM', NULL, 'Completed', '2026-09-09 05:10:12', 22000.00),
(16, 9, 1, 5, 'AC Service', '2026-10-06', '11:00 AM', 'Check Engine ', 'Pending', '2026-10-04 15:54:35', 0.00),
(20, 9, 1, 8, 'AC Service', '2026-10-06', '12:00 PM', NULL, 'Cancelled', '2026-10-04 16:07:02', 0.00),
(24, 9, 4, 8, 'Engine Service', '2026-10-09', '02:00 PM', NULL, 'Completed', '2026-10-04 16:12:13', 20000.00),
(25, 9, 4, 8, 'Battery Check', '2026-10-08', '10:00 AM', NULL, 'In Progress', '2026-10-08 04:13:19', 0.00),
(26, 10, 4, 14, 'General Service', '2026-10-16', '09:00 AM', NULL, 'Cancelled', '2026-10-16 10:14:27', 0.00),
(27, 10, 4, 14, 'General Service', '2026-10-16', '04:00 PM', NULL, 'Pending', '2026-10-16 10:20:05', 0.00),
(28, 8, 1, 11, 'AC Service', '2026-10-18', '11:00 AM', NULL, 'Cancelled', '2026-10-17 03:51:15', 0.00),
(29, 8, 1, 7, 'AC Service', '2026-10-18', '11:00 AM', NULL, 'Pending', '2026-10-17 03:53:33', 0.00);

-- --------------------------------------------------------

--
-- Table structure for table `feedback`
--

CREATE TABLE `feedback` (
  `id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `rating` int(11) NOT NULL,
  `comment` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ;

--
-- Dumping data for table `feedback`
--

INSERT INTO `feedback` (`id`, `booking_id`, `user_id`, `rating`, `comment`, `created_at`) VALUES
(1, 7, 8, 5, 'hi', '2026-08-31 12:28:44'),
(2, 4, 8, 5, 'good', '2026-09-01 06:12:56'),
(3, 14, 8, 4, 'good', '2026-09-09 05:20:23'),
(4, 24, 9, 4, 'Good ', '2026-10-08 04:15:37');

-- --------------------------------------------------------

--
-- Table structure for table `invoices`
--

CREATE TABLE `invoices` (
  `id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `invoice_number` varchar(50) NOT NULL,
  `service_charge` decimal(10,2) DEFAULT 0.00,
  `parts_charge` decimal(10,2) DEFAULT 0.00,
  `tax` decimal(10,2) NOT NULL DEFAULT 0.00,
  `total_amount` decimal(10,2) DEFAULT 0.00,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `invoices`
--

INSERT INTO `invoices` (`id`, `booking_id`, `invoice_number`, `service_charge`, `parts_charge`, `tax`, `total_amount`, `created_at`) VALUES
(1, 7, 'INV-0007', 0.00, 0.00, 0.00, 0.00, '2026-09-01 13:44:03'),
(2, 6, 'INV-0006', 0.00, 0.00, 0.00, 0.00, '2026-09-01 13:58:22'),
(3, 4, 'INV-0004', 0.00, 0.00, 0.00, 0.00, '2026-09-09 04:37:21'),
(4, 14, 'INV-0014', 0.00, 0.00, 0.00, 0.00, '2026-09-09 05:18:51'),
(5, 5, 'INV-0005', 0.00, 0.00, 0.00, 0.00, '2026-10-04 16:22:00'),
(6, 24, 'INV-0024', 20000.00, 0.00, 0.00, 20000.00, '2026-10-08 04:14:30');

-- --------------------------------------------------------

--
-- Table structure for table `technicians`
--

CREATE TABLE `technicians` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `phone` varchar(15) NOT NULL,
  `password` varchar(255) NOT NULL,
  `specialization` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `technicians`
--

INSERT INTO `technicians` (`id`, `name`, `email`, `phone`, `password`, `specialization`, `created_at`) VALUES
(1, 'Babu', 'babu@gmail.com', '6543218907', '123456', 'AC Technician', '2026-08-31 16:18:42'),
(3, 'sabu', 'sabu@gmail.com', '8876543219', '123456', 'Tyre Specialist', '2026-09-02 14:38:59'),
(4, 'Reji', 'reji@gmail.com', '9987654321', '123456', 'Engine Specialist', '2026-09-02 14:39:31'),
(5, 'soman', 'soman@gmail.com', '9364364456', '123456', 'Body & Paint', '2026-10-16 05:47:02');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone` varchar(15) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('customer','admin') DEFAULT 'customer',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `phone`, `password`, `role`, `created_at`) VALUES
(1, 'admin', 'admin@vsms.com', '9876543212', '$2a$10$vW0pMiTfSOPpEoQCVVtuj.NIJPcA9ShLA3G1hSI66JCgigXOcmHyK', 'admin', '2026-08-15 16:39:37'),
(8, 'Amy L', 'amy@gmail.com', '9876542112', '$2a$10$Xx92HN1KLcEnnbCqx/ObQeamct3SDDR5OAOKkvD/nbulL7fR7NZNu', 'customer', '2026-08-15 16:41:38'),
(9, 'Thara V', 'thara@gmail.com', '9876543217', '$2a$10$YSxcBN0cTWVc730sQbvjPud/N3./C.cOI7QdinPP/PyVWVdSTI4gC', 'customer', '2026-08-17 06:42:51'),
(10, 'Anu', 'anu@gmail.com', '8765432166', '$2a$10$r9CSWoqFImcIeuPkE5ZeHe51tqZkVNMADvTTlbI3svYqysuCsPdyK', 'customer', '2026-08-18 04:39:58');

-- --------------------------------------------------------

--
-- Table structure for table `vehicles`
--

CREATE TABLE `vehicles` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `reg_no` varchar(20) NOT NULL,
  `make` varchar(50) NOT NULL,
  `model` varchar(50) NOT NULL,
  `year` year(4) NOT NULL,
  `fuel_type` varchar(20) NOT NULL,
  `color` varchar(30) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `image_url` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `vehicles`
--

INSERT INTO `vehicles` (`id`, `user_id`, `reg_no`, `make`, `model`, `year`, `fuel_type`, `color`, `created_at`, `image_url`) VALUES
(4, 8, 'KL 01 A 2000', 'Alto', '800', '2022', 'Petrol', 'Red', '2026-08-15 16:43:35', NULL),
(5, 9, 'KL 09 F 2004', 'Honda', 'city', '2000', 'Petrol', 'Red', '2026-08-17 06:44:07', '/uploads/vehicles/325481b223283c75222776da.jpg'),
(6, 10, 'KL 09 A 400', 'Honda', 'CB', '2024', 'Petrol', 'Yellow', '2026-08-18 04:41:33', NULL),
(7, 8, 'KL 01 V 2009', 'Honda', 'CB', '2024', 'Petrol', 'Yellow', '2026-09-09 05:02:47', '/uploads/vehicles/8f43386393b514a1184939a2.jpg'),
(8, 9, 'KL 09 F 2137', 'Maruti', 'Swift', '2025', 'Petrol', 'Red', '2026-10-04 16:05:15', '/uploads/vehicles/3e3629367d19214b6164f508.jpg'),
(11, 8, 'KL 06 A 4000', 'Maruti Suzuki', 'Dzire', '2022', 'Petrol', 'White', '2026-10-07 13:43:23', '/uploads/vehicles/5a94db904d0daedf7dfad006.jpg'),
(14, 10, 'KL 55 A 2000', 'Royal Enfield', 'Classic 350', '2020', 'Petrol', 'black', '2026-10-16 10:13:34', NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `vehicle_id` (`vehicle_id`),
  ADD KEY `fk_booking_technician` (`technician_id`);

--
-- Indexes for table `feedback`
--
ALTER TABLE `feedback`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `booking_id` (`booking_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `invoices`
--
ALTER TABLE `invoices`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `booking_id` (`booking_id`),
  ADD UNIQUE KEY `invoice_number` (`invoice_number`);

--
-- Indexes for table `technicians`
--
ALTER TABLE `technicians`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `vehicles`
--
ALTER TABLE `vehicles`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `reg_no` (`reg_no`),
  ADD KEY `user_id` (`user_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `bookings`
--
ALTER TABLE `bookings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT for table `feedback`
--
ALTER TABLE `feedback`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `invoices`
--
ALTER TABLE `invoices`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `technicians`
--
ALTER TABLE `technicians`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `vehicles`
--
ALTER TABLE `vehicles`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `bookings`
--
ALTER TABLE `bookings`
  ADD CONSTRAINT `bookings_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `bookings_ibfk_2` FOREIGN KEY (`vehicle_id`) REFERENCES `vehicles` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_booking_technician` FOREIGN KEY (`technician_id`) REFERENCES `technicians` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `feedback`
--
ALTER TABLE `feedback`
  ADD CONSTRAINT `feedback_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `feedback_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `invoices`
--
ALTER TABLE `invoices`
  ADD CONSTRAINT `invoices_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `vehicles`
--
ALTER TABLE `vehicles`
  ADD CONSTRAINT `vehicles_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
