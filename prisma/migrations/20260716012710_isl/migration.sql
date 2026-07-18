-- CreateTable
CREATE TABLE `accounts` (
    `id` VARCHAR(191) NOT NULL,
    `user_id` VARCHAR(191) NOT NULL,
    `type` VARCHAR(191) NOT NULL,
    `provider` VARCHAR(191) NOT NULL,
    `provider_account_id` VARCHAR(191) NOT NULL,
    `refresh_token` TEXT NULL,
    `access_token` TEXT NULL,
    `expires_at` INTEGER NULL,
    `token_type` VARCHAR(191) NULL,
    `scope` VARCHAR(191) NULL,
    `id_token` TEXT NULL,
    `session_state` VARCHAR(191) NULL,

    UNIQUE INDEX `accounts_provider_provider_account_id_key`(`provider`, `provider_account_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `sessions` (
    `id` VARCHAR(191) NOT NULL,
    `session_token` VARCHAR(191) NOT NULL,
    `user_id` VARCHAR(191) NOT NULL,
    `expires` DATETIME(3) NOT NULL,

    UNIQUE INDEX `sessions_session_token_key`(`session_token`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `users` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `email_verified` DATETIME(3) NULL,
    `image` VARCHAR(191) NOT NULL DEFAULT '/user.jpg',
    `keyImage` VARCHAR(191) NOT NULL DEFAULT '/user.jpg',
    `isActive` BOOLEAN NOT NULL DEFAULT false,
    `password` VARCHAR(191) NULL,
    `role` VARCHAR(191) NOT NULL DEFAULT 'user',
    `diskon` INTEGER NOT NULL DEFAULT 0,
    `kredit` INTEGER NOT NULL DEFAULT 0,
    `poin` INTEGER NOT NULL DEFAULT 0,
    `telp` VARCHAR(191) NULL,
    `alamat` VARCHAR(191) NULL,

    UNIQUE INDEX `users_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `verification_tokens` (
    `identifier` VARCHAR(191) NOT NULL,
    `token` VARCHAR(191) NOT NULL,
    `expires` DATETIME(3) NOT NULL,

    UNIQUE INDEX `verification_tokens_identifier_token_key`(`identifier`, `token`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tokenDiskon` (
    `id` VARCHAR(191) NOT NULL,
    `token` VARCHAR(191) NOT NULL,
    `kategori` VARCHAR(191) NOT NULL,
    `jumlah` INTEGER NOT NULL,
    `percent` INTEGER NOT NULL,
    `nominal` INTEGER NOT NULL,
    `poin` INTEGER NOT NULL,
    `product` VARCHAR(191) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `tokenDiskon_token_key`(`token`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tokenGosok` (
    `id` VARCHAR(191) NOT NULL,
    `token` VARCHAR(191) NOT NULL,
    `image` VARCHAR(191) NOT NULL,
    `jumlah` INTEGER NOT NULL,
    `uraian` VARCHAR(191) NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `tokenGosok_token_key`(`token`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `rewardProduct` (
    `id` VARCHAR(191) NOT NULL,
    `token` VARCHAR(191) NOT NULL,
    `image` VARCHAR(191) NOT NULL,
    `keyImage` VARCHAR(191) NOT NULL,
    `user_id` VARCHAR(191) NULL,
    `title` VARCHAR(191) NOT NULL,
    `jumlah` VARCHAR(191) NOT NULL,
    `isClaimed` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `rewardProduct_token_key`(`token`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `jabatan` (
    `id` VARCHAR(191) NOT NULL,
    `kategori` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tokenDisc` (
    `id` VARCHAR(191) NOT NULL,
    `token` VARCHAR(191) NOT NULL,
    `kategori` VARCHAR(191) NOT NULL,
    `jumlah` INTEGER NOT NULL,
    `forProduct` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `tokenDisc_token_key`(`token`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `itemsTokenDisc` (
    `id` VARCHAR(191) NOT NULL,
    `idToken` VARCHAR(191) NOT NULL,
    `booked` VARCHAR(191) NOT NULL DEFAULT '',
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `transaksi` (
    `id` VARCHAR(191) NOT NULL,
    `idTransaksi` VARCHAR(191) NOT NULL,
    `idUser` VARCHAR(191) NOT NULL,
    `jenisProduk` VARCHAR(191) NOT NULL,
    `metodeBayar` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `noTelp` VARCHAR(191) NOT NULL,
    `idProduk` VARCHAR(191) NOT NULL,
    `namaProduk` VARCHAR(191) NOT NULL,
    `harga` INTEGER NOT NULL,
    `size` VARCHAR(191) NOT NULL,
    `qty` INTEGER NOT NULL,
    `berat` INTEGER NOT NULL,
    `keterangan` VARCHAR(191) NULL,
    `ongkir` INTEGER NOT NULL,
    `pajak` INTEGER NOT NULL,
    `disc` INTEGER NOT NULL,
    `total` INTEGER NOT NULL,
    `kurir` VARCHAR(191) NULL,
    `alamatKirim` VARCHAR(191) NULL,
    `city` VARCHAR(191) NULL,
    `hp` VARCHAR(191) NULL,
    `resi` VARCHAR(191) NULL,
    `updateKirim` VARCHAR(191) NOT NULL DEFAULT 'belum',
    `statusBayar` VARCHAR(191) NOT NULL,
    `pelunas` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `transaksi_idTransaksi_key`(`idTransaksi`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `voucherDiskon` (
    `id` VARCHAR(191) NOT NULL,
    `token` VARCHAR(191) NOT NULL,
    `kategori` VARCHAR(191) NOT NULL,
    `jumlah` INTEGER NOT NULL,
    `percent` INTEGER NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `voucherDiskon_token_key`(`token`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `artikel` (
    `id` VARCHAR(191) NOT NULL,
    `gambar` VARCHAR(191) NOT NULL,
    `keyGambar` VARCHAR(191) NOT NULL,
    `tema` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `subTitle` VARCHAR(191) NOT NULL,
    `isi` TEXT NOT NULL,
    `penulis` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bookingRegis` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idTeamUndangan` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `statusUndangan` VARCHAR(191) NOT NULL,
    `timSekolah` VARCHAR(191) NOT NULL,
    `noTelp` VARCHAR(191) NOT NULL,
    `jabatan` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `timUndangan` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `namaSekolah` VARCHAR(191) NOT NULL,
    `namaTim` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `infoRegis` (
    `id` VARCHAR(191) NOT NULL,
    `kategori` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `isi` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `kompetisi` (
    `id` VARCHAR(191) NOT NULL,
    `logo` VARCHAR(191) NOT NULL,
    `keyLogo` VARCHAR(191) NOT NULL,
    `poster` VARCHAR(191) NOT NULL,
    `keyPoster` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `subTitle` VARCHAR(191) NOT NULL,
    `deskripsi` VARCHAR(191) NOT NULL,
    `isActivePoster` VARCHAR(191) NOT NULL DEFAULT 'off',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `kategoriRegional` (
    `id` VARCHAR(191) NOT NULL,
    `poster` VARCHAR(191) NOT NULL,
    `keyPoster` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `isVote` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `venue` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `gambar1` VARCHAR(191) NOT NULL,
    `keyGambar1` VARCHAR(191) NOT NULL,
    `gambar2` VARCHAR(191) NOT NULL,
    `keyGambar2` VARCHAR(191) NOT NULL,
    `gambar3` VARCHAR(191) NOT NULL,
    `keyGambar3` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `alamat` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `nomorTanding` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `warna` VARCHAR(191) NOT NULL,
    `textColor` VARCHAR(191) NOT NULL,
    `posterTiket` VARCHAR(191) NOT NULL,
    `keyPosterTiket` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `babak` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `jenis` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `groupStage` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `knockOut` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pemain` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `idUser` VARCHAR(191) NOT NULL,
    `foto` VARCHAR(191) NOT NULL DEFAULT '/user.jpg',
    `keyFoto` VARCHAR(191) NOT NULL DEFAULT '/user.jpg',
    `nama` VARCHAR(191) NULL,
    `tempatLahir` VARCHAR(191) NULL,
    `tanggalLahir` VARCHAR(191) NULL,
    `alamat` VARCHAR(191) NULL,
    `email` VARCHAR(191) NULL,
    `noTelp` VARCHAR(191) NULL,
    `noPunggung` VARCHAR(191) NULL,
    `jabatan` VARCHAR(191) NOT NULL,
    `posisi` VARCHAR(191) NOT NULL,
    `posMain` VARCHAR(191) NULL,
    `timSekolah` VARCHAR(191) NOT NULL,
    `noTanding` VARCHAR(191) NOT NULL,
    `kartuPelajar` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `keyKartuPelajar` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `statement` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `keyStatement` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `statusVerif` VARCHAR(191) NOT NULL DEFAULT 'Belum Terverifikasi',
    `statusMain` VARCHAR(191) NULL,
    `jmlGol` INTEGER NOT NULL DEFAULT 0,
    `jmlYellowCard` INTEGER NOT NULL DEFAULT 0,
    `jmlRedCard` INTEGER NOT NULL DEFAULT 0,
    `jmlFouls` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `pemain_idUser_key`(`idUser`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `team` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `nomorTanding` VARCHAR(191) NOT NULL,
    `kodeAkses` VARCHAR(191) NOT NULL,
    `namaSekolah` VARCHAR(191) NOT NULL,
    `namaTim` VARCHAR(191) NULL,
    `julukan` VARCHAR(191) NULL,
    `namaSuporter` VARCHAR(191) NULL,
    `logo` VARCHAR(191) NOT NULL,
    `keyLogo` VARCHAR(191) NOT NULL,
    `alamat` VARCHAR(191) NULL,
    `suratPengantar` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `keySuratPengantar` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `admJumlah` INTEGER NOT NULL DEFAULT 0,
    `bayarJumlah` INTEGER NOT NULL DEFAULT 0,
    `statusBayar` VARCHAR(191) NOT NULL DEFAULT '-',
    `suratIjin` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `keySuratIjin` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `suratPernyataan` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `keySuratPernyataan` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `jersey` VARCHAR(191) NOT NULL DEFAULT '/user.jpg',
    `keyJersey` VARCHAR(191) NOT NULL DEFAULT '/user.jpg',
    `statusVerif` VARCHAR(191) NOT NULL DEFAULT 'undangan',
    `idBabak` VARCHAR(191) NOT NULL DEFAULT '-',
    `babak` VARCHAR(191) NOT NULL DEFAULT '-',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `klasemen` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idGroup` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `nomorTanding` VARCHAR(191) NOT NULL,
    `group` VARCHAR(191) NOT NULL,
    `namaSekolah` VARCHAR(191) NOT NULL,
    `namaTim` VARCHAR(191) NULL,
    `logo` VARCHAR(191) NOT NULL,
    `main` INTEGER NOT NULL DEFAULT 0,
    `golMasuk` INTEGER NOT NULL DEFAULT 0,
    `golBobol` INTEGER NOT NULL DEFAULT 0,
    `golSelisih` INTEGER NOT NULL DEFAULT 0,
    `poin` INTEGER NOT NULL DEFAULT 0,
    `kartuKuning` INTEGER NOT NULL DEFAULT 0,
    `kartuMerah` INTEGER NOT NULL DEFAULT 0,
    `akumulasiKartu` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gugurTeam` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idKnockOut` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `namaSekolah` VARCHAR(191) NOT NULL,
    `namaTim` VARCHAR(191) NOT NULL,
    `logo` VARCHAR(191) NOT NULL,
    `tanggal` VARCHAR(191) NOT NULL,
    `pukul` VARCHAR(191) NOT NULL,
    `venue` VARCHAR(191) NOT NULL,
    `head` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `win` VARCHAR(191) NOT NULL,
    `score` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `referee` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idUser` VARCHAR(191) NOT NULL,
    `foto` VARCHAR(191) NOT NULL DEFAULT '/user.jpg',
    `keyFoto` VARCHAR(191) NOT NULL DEFAULT '/user.jpg',
    `nama` VARCHAR(191) NULL,
    `tempatLahir` VARCHAR(191) NULL,
    `tanggalLahir` VARCHAR(191) NULL,
    `alamat` VARCHAR(191) NULL,
    `email` VARCHAR(191) NULL,
    `noTelp` VARCHAR(191) NULL,
    `jabatan` VARCHAR(191) NOT NULL,
    `statusVerif` VARCHAR(191) NOT NULL DEFAULT 'Belum Terverifikasi',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `referee_idUser_key`(`idUser`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `matchRef` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idPertandingan` VARCHAR(191) NOT NULL,
    `idReferee` VARCHAR(191) NOT NULL,
    `foto` VARCHAR(191) NOT NULL DEFAULT '/user.jpg',
    `nama` VARCHAR(191) NOT NULL,
    `jabatan` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `volunteer` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idUser` VARCHAR(191) NOT NULL,
    `foto` VARCHAR(191) NOT NULL DEFAULT '/user.jpg',
    `keyFoto` VARCHAR(191) NOT NULL DEFAULT '/user.jpg',
    `nama` VARCHAR(191) NULL,
    `tempatLahir` VARCHAR(191) NULL,
    `tanggalLahir` VARCHAR(191) NULL,
    `alamat` VARCHAR(191) NULL,
    `email` VARCHAR(191) NULL,
    `noTelp` VARCHAR(191) NULL,
    `jabatan` VARCHAR(191) NOT NULL,
    `statusVerif` VARCHAR(191) NOT NULL DEFAULT 'Belum Terverifikasi',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `volunteer_idUser_key`(`idUser`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hariKe` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pertandingan` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idHari` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idVenue` VARCHAR(191) NOT NULL,
    `kompetisi` VARCHAR(191) NOT NULL,
    `regional` VARCHAR(191) NOT NULL,
    `nomorTanding` VARCHAR(191) NOT NULL,
    `hariKe` VARCHAR(191) NOT NULL,
    `babak` VARCHAR(191) NOT NULL,
    `perangkatPertandingan` VARCHAR(191) NOT NULL DEFAULT '-',
    `tanggal` VARCHAR(191) NOT NULL,
    `pukul` VARCHAR(191) NOT NULL,
    `venue` VARCHAR(191) NOT NULL,
    `suhu` VARCHAR(191) NOT NULL DEFAULT '-',
    `idTeamA` VARCHAR(191) NOT NULL,
    `idTeamB` VARCHAR(191) NOT NULL,
    `logoA` VARCHAR(191) NOT NULL,
    `logoB` VARCHAR(191) NOT NULL,
    `timA` VARCHAR(191) NOT NULL,
    `timB` VARCHAR(191) NOT NULL,
    `scoreA` VARCHAR(191) NOT NULL DEFAULT '-',
    `scoreB` VARCHAR(191) NOT NULL DEFAULT '-',
    `ballPossA` INTEGER NOT NULL DEFAULT 0,
    `ballPossB` INTEGER NOT NULL DEFAULT 0,
    `shootA` INTEGER NOT NULL DEFAULT 0,
    `shootB` INTEGER NOT NULL DEFAULT 0,
    `shootOnGoalA` INTEGER NOT NULL DEFAULT 0,
    `shootOnGoalB` INTEGER NOT NULL DEFAULT 0,
    `idMVP` VARCHAR(191) NOT NULL DEFAULT '-',
    `catatan` VARCHAR(191) NOT NULL DEFAULT 'no data',
    `tiketIsActive` BOOLEAN NOT NULL DEFAULT false,
    `statusTiket` VARCHAR(191) NOT NULL DEFAULT 'off',
    `head` BOOLEAN NOT NULL DEFAULT false,
    `statusPertandingan` VARCHAR(191) NOT NULL DEFAULT 'scheduled',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `scorer` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idPertandingan` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `idPemain` VARCHAR(191) NOT NULL,
    `foto` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `menit` VARCHAR(191) NOT NULL,
    `jenis` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fouls` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idPertandingan` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `idPemain` VARCHAR(191) NOT NULL,
    `foto` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `menit` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bobol` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idPertandingan` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `idScorer` VARCHAR(191) NOT NULL,
    `menit` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `bobol_idScorer_key`(`idScorer`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `poin` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idPertandingan` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `idTeamKlas` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `headToHead` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idPertandingan` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `idTeamKlas` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `yellowCard` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idPertandingan` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `idPemain` VARCHAR(191) NOT NULL,
    `foto` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `menit` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `redCard` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idPertandingan` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `idPemain` VARCHAR(191) NOT NULL,
    `foto` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `menit` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `venueTiket` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idVenue` VARCHAR(191) NOT NULL,
    `gambar` VARCHAR(191) NOT NULL,
    `keyGambar` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `keterangan` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ketentuanTiket` (
    `id` VARCHAR(191) NOT NULL,
    `kategori` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `isi` TEXT NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `kategoriTiket` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idHari` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idPertandingan` VARCHAR(191) NOT NULL,
    `idVenueTiket` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `harga` INTEGER NOT NULL,
    `warnaBg` VARCHAR(191) NOT NULL,
    `textColor` VARCHAR(191) NOT NULL,
    `grid` VARCHAR(191) NOT NULL,
    `gridLaptop` VARCHAR(191) NOT NULL,
    `overflow` VARCHAR(191) NOT NULL,
    `seatCat` VARCHAR(191) NOT NULL,
    `isPajak` BOOLEAN NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `nomorSeat` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idHari` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idPertandingan` VARCHAR(191) NOT NULL,
    `idKategoriTiket` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `jmlNonSeatJual` INTEGER NOT NULL DEFAULT 0,
    `jmlNonSeatBeli` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ticket` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idHari` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idPertandingan` VARCHAR(191) NOT NULL,
    `idKategoriTiket` VARCHAR(191) NOT NULL,
    `idSeat` VARCHAR(191) NOT NULL,
    `kompetisi` VARCHAR(191) NOT NULL,
    `regional` VARCHAR(191) NOT NULL,
    `nomorTanding` VARCHAR(191) NOT NULL,
    `hariKe` VARCHAR(191) NOT NULL,
    `babak` VARCHAR(191) NOT NULL,
    `kategoriTiket` VARCHAR(191) NOT NULL,
    `timA` VARCHAR(191) NOT NULL,
    `timB` VARCHAR(191) NOT NULL,
    `logoA` VARCHAR(191) NOT NULL,
    `logoB` VARCHAR(191) NOT NULL,
    `tanggal` VARCHAR(191) NOT NULL,
    `waktu` VARCHAR(191) NOT NULL,
    `venue` VARCHAR(191) NOT NULL,
    `idTransaksi` VARCHAR(191) NOT NULL,
    `idUser` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `noTelp` VARCHAR(191) NOT NULL,
    `harga` INTEGER NOT NULL,
    `pajak` INTEGER NOT NULL,
    `disc` INTEGER NOT NULL,
    `total` INTEGER NOT NULL,
    `noSeat` VARCHAR(191) NOT NULL,
    `jenisBayar` VARCHAR(191) NOT NULL,
    `statusBayar` VARCHAR(191) NOT NULL,
    `pelunas` VARCHAR(191) NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `kompetisiDance` (
    `id` VARCHAR(191) NOT NULL,
    `logo` VARCHAR(191) NOT NULL,
    `keyLogo` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `mainComp` VARCHAR(191) NOT NULL,
    `regional` VARCHAR(191) NOT NULL,
    `venue` VARCHAR(191) NOT NULL,
    `subTitle` VARCHAR(191) NOT NULL,
    `deskripsi` VARCHAR(191) NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `babakDance` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `tanggal` VARCHAR(191) NOT NULL,
    `logo` VARCHAR(191) NOT NULL,
    `keyLogo` VARCHAR(191) NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT false,
    `isVote` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `teamDance` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `kodeAkses` VARCHAR(191) NOT NULL,
    `namaSekolah` VARCHAR(191) NOT NULL,
    `namaTim` VARCHAR(191) NOT NULL DEFAULT '-',
    `tema` VARCHAR(191) NOT NULL DEFAULT '-',
    `logo` VARCHAR(191) NOT NULL,
    `keyLogo` VARCHAR(191) NOT NULL,
    `suratPengantar` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `keySuratPengantar` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `admJumlah` INTEGER NOT NULL DEFAULT 0,
    `bayarJumlah` INTEGER NOT NULL DEFAULT 0,
    `statusBayar` VARCHAR(191) NOT NULL DEFAULT '-',
    `suratIjin` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `keySuratIjin` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `suratPernyataan` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `keySuratPernyataan` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `fotoTim` VARCHAR(191) NOT NULL DEFAULT '/user.jpg',
    `keyFotoTim` VARCHAR(191) NOT NULL DEFAULT '/user.jpg',
    `statusVerif` VARCHAR(191) NOT NULL DEFAULT 'belum',
    `performYt` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pemainDance` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `idUser` VARCHAR(191) NOT NULL,
    `foto` VARCHAR(191) NOT NULL DEFAULT '/user.jpg',
    `keyFoto` VARCHAR(191) NOT NULL DEFAULT '/user.jpg',
    `nama` VARCHAR(191) NULL,
    `tempatLahir` VARCHAR(191) NULL,
    `tanggalLahir` VARCHAR(191) NULL,
    `alamat` VARCHAR(191) NULL,
    `email` VARCHAR(191) NULL,
    `noTelp` VARCHAR(191) NULL,
    `timSekolah` VARCHAR(191) NOT NULL,
    `kartuPelajar` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `keyKartuPelajar` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `statement` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `keyStatement` VARCHAR(191) NOT NULL DEFAULT '/dokumen.jpg',
    `statusVerif` VARCHAR(191) NOT NULL DEFAULT 'Belum Terverifikasi',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `pemainDance_idUser_key`(`idUser`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `danceVote` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idUser` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `tim` VARCHAR(191) NOT NULL,
    `sekolah` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `nilaiDance` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `subTitle` VARCHAR(191) NOT NULL,
    `predikat` VARCHAR(191) NULL,
    `nilai` DOUBLE NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `produk` (
    `id` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `image1` VARCHAR(191) NOT NULL,
    `image2` VARCHAR(191) NOT NULL,
    `image3` VARCHAR(191) NOT NULL,
    `jenis` VARCHAR(191) NOT NULL,
    `kategori` VARCHAR(191) NOT NULL,
    `sub1` VARCHAR(191) NOT NULL DEFAULT 'no data',
    `sub2` VARCHAR(191) NOT NULL DEFAULT 'no data',
    `sub3` VARCHAR(191) NOT NULL DEFAULT 'no data',
    `berat` INTEGER NOT NULL,
    `stok` INTEGER NOT NULL,
    `harga` INTEGER NOT NULL,
    `hargaDisc` INTEGER NOT NULL DEFAULT 0,
    `discLabel` VARCHAR(191) NOT NULL DEFAULT 'no',
    `status` VARCHAR(191) NOT NULL DEFAULT 'on sale',
    `deskripsi` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `chart` (
    `id` VARCHAR(191) NOT NULL,
    `idUser` VARCHAR(191) NOT NULL,
    `idProduct` VARCHAR(191) NOT NULL,
    `qty` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `kategoriProdukSmt` (
    `id` VARCHAR(191) NOT NULL,
    `logo` VARCHAR(191) NOT NULL,
    `keyLogo` VARCHAR(191) NOT NULL,
    `gambar` VARCHAR(191) NOT NULL,
    `keyGambar` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `deskripsi` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `produkSmt` (
    `id` VARCHAR(191) NOT NULL,
    `idKategoriSmt` VARCHAR(191) NOT NULL,
    `kategori` VARCHAR(191) NOT NULL,
    `jenis` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `deskripsi` VARCHAR(191) NOT NULL,
    `image1` VARCHAR(191) NOT NULL,
    `keyImage1` VARCHAR(191) NOT NULL,
    `image2` VARCHAR(191) NOT NULL,
    `keyImage2` VARCHAR(191) NOT NULL,
    `image3` VARCHAR(191) NOT NULL,
    `keyImage3` VARCHAR(191) NOT NULL,
    `harga` INTEGER NOT NULL,
    `hargaDisc` INTEGER NOT NULL DEFAULT 0,
    `discLabel` VARCHAR(191) NOT NULL DEFAULT 'no',
    `status` VARCHAR(191) NOT NULL DEFAULT 'sale',
    `link1` VARCHAR(191) NOT NULL,
    `link2` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `kompetisiSup` (
    `id` VARCHAR(191) NOT NULL,
    `logo` VARCHAR(191) NOT NULL,
    `keyLogo` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `mainComp` VARCHAR(191) NOT NULL,
    `regional` VARCHAR(191) NOT NULL,
    `venue` VARCHAR(191) NOT NULL,
    `subTitle` VARCHAR(191) NOT NULL,
    `deskripsi` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `babakSup` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `poster` VARCHAR(191) NOT NULL,
    `keyPoster` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `tanggal` VARCHAR(191) NOT NULL,
    `isActivePoster` VARCHAR(191) NOT NULL DEFAULT 'off',
    `isVote` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `nilaiSup` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `logo` VARCHAR(191) NOT NULL,
    `keyLogo` VARCHAR(191) NOT NULL,
    `gambar` VARCHAR(191) NOT NULL,
    `keyGambar` VARCHAR(191) NOT NULL,
    `namaTim` VARCHAR(191) NOT NULL,
    `sekolah` VARCHAR(191) NOT NULL,
    `kode` VARCHAR(191) NOT NULL,
    `chants` TEXT NULL,
    `musikalitasN` VARCHAR(191) NULL,
    `musikalitasP` DOUBLE NOT NULL DEFAULT 0,
    `musikalitas` DOUBLE NOT NULL DEFAULT 0,
    `lirikN` VARCHAR(191) NULL,
    `lirikP` DOUBLE NOT NULL DEFAULT 0,
    `lirik` DOUBLE NOT NULL DEFAULT 0,
    `originalitasN` VARCHAR(191) NULL,
    `originalitasP` DOUBLE NOT NULL DEFAULT 0,
    `originalitas` DOUBLE NOT NULL DEFAULT 0,
    `jumlahN` VARCHAR(191) NULL,
    `jumlahP` DOUBLE NOT NULL DEFAULT 0,
    `jumlah` DOUBLE NOT NULL DEFAULT 0,
    `artistikN` VARCHAR(191) NULL,
    `artistikP` DOUBLE NOT NULL DEFAULT 0,
    `artistik` DOUBLE NOT NULL DEFAULT 0,
    `keragamanN` VARCHAR(191) NULL,
    `keragamanP` DOUBLE NOT NULL DEFAULT 0,
    `keragaman` DOUBLE NOT NULL DEFAULT 0,
    `maskotN` VARCHAR(191) NULL,
    `maskotP` DOUBLE NOT NULL DEFAULT 0,
    `maskot` DOUBLE NOT NULL DEFAULT 0,
    `bernyanyiN` VARCHAR(191) NULL,
    `bernyanyiP` DOUBLE NOT NULL DEFAULT 0,
    `bernyanyi` DOUBLE NOT NULL DEFAULT 0,
    `tabuhanN` VARCHAR(191) NULL,
    `tabuhanP` DOUBLE NOT NULL DEFAULT 0,
    `tabuhan` DOUBLE NOT NULL DEFAULT 0,
    `tepukanN` VARCHAR(191) NULL,
    `tepukanP` DOUBLE NOT NULL DEFAULT 0,
    `tepukan` DOUBLE NOT NULL DEFAULT 0,
    `aksiKoreoN` VARCHAR(191) NULL,
    `aksiKoreoP` DOUBLE NOT NULL DEFAULT 0,
    `aksiKoreo` DOUBLE NOT NULL DEFAULT 0,
    `dressCodeN` VARCHAR(191) NULL,
    `dressCodeP` DOUBLE NOT NULL DEFAULT 0,
    `dressCode` DOUBLE NOT NULL DEFAULT 0,
    `barisanN` VARCHAR(191) NULL,
    `barisanP` DOUBLE NOT NULL DEFAULT 0,
    `barisan` DOUBLE NOT NULL DEFAULT 0,
    `kehadiranN` VARCHAR(191) NULL,
    `kehadiranP` DOUBLE NOT NULL DEFAULT 0,
    `kehadiran` DOUBLE NOT NULL DEFAULT 0,
    `panitiaN` VARCHAR(191) NULL,
    `panitiaP` DOUBLE NOT NULL DEFAULT 0,
    `panitia` DOUBLE NOT NULL DEFAULT 0,
    `suporterLawanN` VARCHAR(191) NULL,
    `suporterLawanP` DOUBLE NOT NULL DEFAULT 0,
    `suporterLawan` DOUBLE NOT NULL DEFAULT 0,
    `actionN` VARCHAR(191) NULL,
    `actionP` DOUBLE NOT NULL DEFAULT 0,
    `action` DOUBLE NOT NULL DEFAULT 0,
    `luarN` VARCHAR(191) NULL,
    `luarP` DOUBLE NOT NULL DEFAULT 0,
    `luar` DOUBLE NOT NULL DEFAULT 0,
    `dalamN` VARCHAR(191) NULL,
    `dalamP` DOUBLE NOT NULL DEFAULT 0,
    `dalam` DOUBLE NOT NULL DEFAULT 0,
    `konsistensiN` VARCHAR(191) NULL,
    `konsistensiP` DOUBLE NOT NULL DEFAULT 0,
    `konsistensi` DOUBLE NOT NULL DEFAULT 0,
    `kVoteN` VARCHAR(191) NULL,
    `kVoteP` DOUBLE NOT NULL DEFAULT 0,
    `kVote` DOUBLE NOT NULL DEFAULT 0,
    `pVoteN` VARCHAR(191) NULL,
    `pVoteP` DOUBLE NOT NULL DEFAULT 0,
    `pVote` DOUBLE NOT NULL DEFAULT 0,
    `total` DOUBLE NOT NULL DEFAULT 0,
    `statusBabak` VARCHAR(191) NOT NULL DEFAULT 'non',
    `kVoteFinal` DOUBLE NOT NULL DEFAULT 0,
    `performYt` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pemainSup` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `idUser` VARCHAR(191) NOT NULL,
    `sekolah` VARCHAR(191) NOT NULL,
    `foto` VARCHAR(191) NOT NULL,
    `keyFoto` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `jabatan` VARCHAR(191) NOT NULL,
    `noTelp` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `statusVerif` VARCHAR(191) NOT NULL DEFAULT 'Belum Terverifikasi',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `pemainSup_idUser_key`(`idUser`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `kVote` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idUser` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `idTeamA` VARCHAR(191) NOT NULL,
    `timA` VARCHAR(191) NOT NULL,
    `sekolahA` VARCHAR(191) NOT NULL,
    `idTeamB` VARCHAR(191) NOT NULL,
    `timB` VARCHAR(191) NOT NULL,
    `sekolahB` VARCHAR(191) NOT NULL,
    `idTeamC` VARCHAR(191) NOT NULL,
    `timC` VARCHAR(191) NOT NULL,
    `sekolahC` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pVote` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idUser` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `tim` VARCHAR(191) NOT NULL,
    `sekolah` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pemainVote` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idUser` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `idPemain` VARCHAR(191) NOT NULL,
    `foto` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `pemainVote_idUser_key`(`idUser`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `topPemainVote` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idPertandingan` VARCHAR(191) NOT NULL,
    `idTeam` VARCHAR(191) NOT NULL,
    `idPemain` VARCHAR(191) NOT NULL,
    `foto` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `jmlVote` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `topPemainVote_idPemain_key`(`idPemain`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `vendorDok` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `logo` VARCHAR(191) NOT NULL,
    `keyLogo` VARCHAR(191) NOT NULL,
    `namaVendor` VARCHAR(191) NOT NULL,
    `deskripsi` VARCHAR(191) NOT NULL,
    `noTelp` VARCHAR(191) NOT NULL,
    `link` VARCHAR(191) NOT NULL,
    `kodeAkses` VARCHAR(191) NOT NULL,
    `statusVerif` VARCHAR(191) NOT NULL DEFAULT 'Belum Terverifikasi',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pemainDok` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idVendor` VARCHAR(191) NOT NULL,
    `idUser` VARCHAR(191) NOT NULL,
    `vendor` VARCHAR(191) NOT NULL,
    `foto` VARCHAR(191) NOT NULL,
    `keyFoto` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `jabatan` VARCHAR(191) NOT NULL,
    `noTelp` VARCHAR(191) NOT NULL,
    `tempatLahir` VARCHAR(191) NULL,
    `tanggalLahir` VARCHAR(191) NULL,
    `alamat` VARCHAR(191) NULL,
    `email` VARCHAR(191) NOT NULL,
    `statusVerif` VARCHAR(191) NOT NULL DEFAULT 'Belum Terverifikasi',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `pemainDok_idUser_key`(`idUser`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `imageDok` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idHari` VARCHAR(191) NOT NULL,
    `idPertandingan` VARCHAR(191) NOT NULL,
    `idVendor` VARCHAR(191) NOT NULL,
    `idPemain` VARCHAR(191) NOT NULL,
    `gambar` VARCHAR(191) NOT NULL,
    `keyGambar` VARCHAR(191) NOT NULL,
    `harga` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `cartDok` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idHari` VARCHAR(191) NOT NULL,
    `idPertandingan` VARCHAR(191) NOT NULL,
    `idVendor` VARCHAR(191) NOT NULL,
    `gambar` VARCHAR(191) NOT NULL,
    `keyGambar` VARCHAR(191) NOT NULL,
    `idUser` VARCHAR(191) NOT NULL,
    `idImage` VARCHAR(191) NOT NULL,
    `harga` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `imageDokTrans` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idNomorTanding` VARCHAR(191) NOT NULL,
    `idBabak` VARCHAR(191) NOT NULL,
    `idHari` VARCHAR(191) NOT NULL,
    `idPertandingan` VARCHAR(191) NOT NULL,
    `idVendor` VARCHAR(191) NOT NULL,
    `idImage` VARCHAR(191) NOT NULL,
    `gambar` VARCHAR(191) NOT NULL,
    `keyGambar` VARCHAR(191) NOT NULL,
    `idTransaksi` VARCHAR(191) NOT NULL,
    `idUser` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `harga` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL,
    `pelunas` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `aboutus` (
    `id` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `subTitle` VARCHAR(191) NOT NULL,
    `isi` TEXT NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `boardCommittee` (
    `id` VARCHAR(191) NOT NULL,
    `foto` VARCHAR(191) NOT NULL,
    `keyFoto` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `kategori` VARCHAR(191) NOT NULL,
    `jabatan` VARCHAR(191) NOT NULL,
    `noTelp` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `ig` VARCHAR(191) NOT NULL,
    `igLink` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `informasi` (
    `id` VARCHAR(191) NOT NULL,
    `kategori` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `subTitle` VARCHAR(191) NOT NULL,
    `isi` TEXT NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `dokumen` (
    `id` VARCHAR(191) NOT NULL,
    `kategori` VARCHAR(191) NOT NULL,
    `gambar` VARCHAR(191) NOT NULL,
    `keyGambar` VARCHAR(191) NOT NULL,
    `filePdf` VARCHAR(191) NOT NULL,
    `keyFilePdf` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `subTitle` VARCHAR(191) NOT NULL,
    `isi` TEXT NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gambar` (
    `id` VARCHAR(191) NOT NULL,
    `kategori` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `image` VARCHAR(191) NOT NULL,
    `keyImage` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `youtube` (
    `id` VARCHAR(191) NOT NULL,
    `kategori` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `kode` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gallery` (
    `id` VARCHAR(191) NOT NULL,
    `idKompetisi` VARCHAR(191) NOT NULL,
    `idRegional` VARCHAR(191) NOT NULL,
    `idHari` VARCHAR(191) NOT NULL,
    `kategori` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `image` VARCHAR(191) NOT NULL,
    `keyImage` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `accounts` ADD CONSTRAINT `accounts_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `sessions` ADD CONSTRAINT `sessions_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
