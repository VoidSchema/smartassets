-- CreateTable
CREATE TABLE `pegawai` (
    `id_pegawai` INTEGER NOT NULL AUTO_INCREMENT,
    `nama` VARCHAR(191) NOT NULL,
    `username` VARCHAR(191) NOT NULL,
    `sandi` VARCHAR(191) NOT NULL,
    `gender` ENUM('LAKI_LAKI', 'PEREMPUAN') NOT NULL,
    `create_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `update_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `pegawai_username_key`(`username`),
    PRIMARY KEY (`id_pegawai`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pengelola_aset` (
    `id_pengelola` INTEGER NOT NULL AUTO_INCREMENT,
    `id_pegawai` INTEGER NOT NULL,
    `level` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `update_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `pengelola_aset_id_pegawai_key`(`id_pegawai`),
    PRIMARY KEY (`id_pengelola`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `kategori_aset` (
    `id_kategori_aset` INTEGER NOT NULL AUTO_INCREMENT,
    `kode_kategori` VARCHAR(191) NOT NULL,
    `nama_kategori` VARCHAR(191) NOT NULL,
    `deskripsi_kategori` TEXT NULL,
    `create_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `update_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `kategori_aset_kode_kategori_key`(`kode_kategori`),
    PRIMARY KEY (`id_kategori_aset`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `lokasi_aset` (
    `id_lokasi_aset` INTEGER NOT NULL AUTO_INCREMENT,
    `kode_lokasi_aset` VARCHAR(191) NOT NULL,
    `nama_lokasi_aset` VARCHAR(191) NOT NULL,
    `deskripsi_lokasi_aset` TEXT NULL,
    `create_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `update_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `lokasi_aset_kode_lokasi_aset_key`(`kode_lokasi_aset`),
    PRIMARY KEY (`id_lokasi_aset`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `aset` (
    `id_aset` INTEGER NOT NULL AUTO_INCREMENT,
    `kode_aset` VARCHAR(191) NOT NULL,
    `id_kategori_aset` INTEGER NOT NULL,
    `id_lokasi_aset` INTEGER NOT NULL,
    `nama_aset` VARCHAR(191) NOT NULL,
    `status_aset` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `update_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `aset_kode_aset_key`(`kode_aset`),
    PRIMARY KEY (`id_aset`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `serah_terima_aset` (
    `id_sta` INTEGER NOT NULL AUTO_INCREMENT,
    `id_pegawai_terima` INTEGER NOT NULL,
    `id_pegawai_serah` INTEGER NOT NULL,
    `create_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `update_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id_sta`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `serah_terima_aset_detail` (
    `id_sta_detail` INTEGER NOT NULL AUTO_INCREMENT,
    `id_sta` INTEGER NOT NULL,
    `id_aset` INTEGER NOT NULL,
    `status_serah` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `update_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id_sta_detail`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pinjam_aset` (
    `id_pinjam` INTEGER NOT NULL AUTO_INCREMENT,
    `id_pegawai_terima` INTEGER NOT NULL,
    `id_pegawai_serah` INTEGER NOT NULL,
    `create_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `update_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id_pinjam`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pinjam_aset_detail` (
    `id_pinjam_detail` INTEGER NOT NULL AUTO_INCREMENT,
    `id_pinjam` INTEGER NOT NULL,
    `id_aset` INTEGER NOT NULL,
    `status_kembali` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `update_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id_pinjam_detail`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `maintenance_aset` (
    `id_maintenance` INTEGER NOT NULL AUTO_INCREMENT,
    `id_pegawai` INTEGER NOT NULL,
    `id_aset` INTEGER NOT NULL,
    `status_maintenance` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `update_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id_maintenance`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hapus_aset` (
    `id_hapus` INTEGER NOT NULL AUTO_INCREMENT,
    `id_pegawai` INTEGER NOT NULL,
    `create_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `update_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id_hapus`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hapus_aset_detail` (
    `id_hapus_detail` INTEGER NOT NULL AUTO_INCREMENT,
    `id_hapus` INTEGER NOT NULL,
    `id_aset` INTEGER NOT NULL,
    `create_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `update_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id_hapus_detail`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `pengelola_aset` ADD CONSTRAINT `pengelola_aset_id_pegawai_fkey` FOREIGN KEY (`id_pegawai`) REFERENCES `pegawai`(`id_pegawai`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `aset` ADD CONSTRAINT `aset_id_kategori_aset_fkey` FOREIGN KEY (`id_kategori_aset`) REFERENCES `kategori_aset`(`id_kategori_aset`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `aset` ADD CONSTRAINT `aset_id_lokasi_aset_fkey` FOREIGN KEY (`id_lokasi_aset`) REFERENCES `lokasi_aset`(`id_lokasi_aset`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `serah_terima_aset` ADD CONSTRAINT `serah_terima_aset_id_pegawai_terima_fkey` FOREIGN KEY (`id_pegawai_terima`) REFERENCES `pegawai`(`id_pegawai`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `serah_terima_aset` ADD CONSTRAINT `serah_terima_aset_id_pegawai_serah_fkey` FOREIGN KEY (`id_pegawai_serah`) REFERENCES `pegawai`(`id_pegawai`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `serah_terima_aset_detail` ADD CONSTRAINT `serah_terima_aset_detail_id_sta_fkey` FOREIGN KEY (`id_sta`) REFERENCES `serah_terima_aset`(`id_sta`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `serah_terima_aset_detail` ADD CONSTRAINT `serah_terima_aset_detail_id_aset_fkey` FOREIGN KEY (`id_aset`) REFERENCES `aset`(`id_aset`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pinjam_aset` ADD CONSTRAINT `pinjam_aset_id_pegawai_terima_fkey` FOREIGN KEY (`id_pegawai_terima`) REFERENCES `pegawai`(`id_pegawai`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pinjam_aset` ADD CONSTRAINT `pinjam_aset_id_pegawai_serah_fkey` FOREIGN KEY (`id_pegawai_serah`) REFERENCES `pegawai`(`id_pegawai`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pinjam_aset_detail` ADD CONSTRAINT `pinjam_aset_detail_id_pinjam_fkey` FOREIGN KEY (`id_pinjam`) REFERENCES `pinjam_aset`(`id_pinjam`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pinjam_aset_detail` ADD CONSTRAINT `pinjam_aset_detail_id_aset_fkey` FOREIGN KEY (`id_aset`) REFERENCES `aset`(`id_aset`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `maintenance_aset` ADD CONSTRAINT `maintenance_aset_id_pegawai_fkey` FOREIGN KEY (`id_pegawai`) REFERENCES `pegawai`(`id_pegawai`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `maintenance_aset` ADD CONSTRAINT `maintenance_aset_id_aset_fkey` FOREIGN KEY (`id_aset`) REFERENCES `aset`(`id_aset`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hapus_aset` ADD CONSTRAINT `hapus_aset_id_pegawai_fkey` FOREIGN KEY (`id_pegawai`) REFERENCES `pegawai`(`id_pegawai`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hapus_aset_detail` ADD CONSTRAINT `hapus_aset_detail_id_hapus_fkey` FOREIGN KEY (`id_hapus`) REFERENCES `hapus_aset`(`id_hapus`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hapus_aset_detail` ADD CONSTRAINT `hapus_aset_detail_id_aset_fkey` FOREIGN KEY (`id_aset`) REFERENCES `aset`(`id_aset`) ON DELETE RESTRICT ON UPDATE CASCADE;
