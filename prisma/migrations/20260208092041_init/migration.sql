/*
  Warnings:

  - You are about to drop the `pengelola_aset` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `pengelola_aset` DROP FOREIGN KEY `pengelola_aset_id_pegawai_fkey`;

-- AlterTable
ALTER TABLE `pegawai` ADD COLUMN `role` ENUM('ADMIN_INSTANSI', 'STAFF', 'TEKNISI', 'PENGELOLA_ASET') NOT NULL DEFAULT 'STAFF';

-- DropTable
DROP TABLE `pengelola_aset`;
