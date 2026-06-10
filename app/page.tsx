import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black min-h-screen">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center py-16 px-8 bg-white dark:bg-black rounded-lg shadow-lg sm:items-start">
        {/* Ganti gambar atau logo jika perlu */}
        {/* <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        /> */}

        {/* Judul dan pengantar */}
        <div className="mb-8 text-center sm:text-left">
          <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50 mb-4">
            Biografi Saya
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Berikut adalah sedikit tentang saya:
          </p>
        </div>

        {/* Isi biografi */}
        <div className="space-y-4">
          <p className="text-xl text-black dark:text-zinc-50">
            <strong>Nama:</strong> [Muhammad Rizky Hidayah Akbar]
          </p>
          <p className="text-xl text-black dark:text-zinc-50">
            <strong>Perkenalan Singkat:</strong> Lulusan S1 Informatika pada Universitas Syiah Kuala dengan beberapa pengalaman di kampus. Pernah mengikuti Kuliah Kerja Praktik di Information and Communication Technology (ICT) Universitas Syiah Kuala, sehingga mengasah kemampuan bekerja lapangan, bekerja secara individu dan bekerja tim, serta mengasah kemampuan dalam berpikir cepat, kritis, dan tanggap. Aktif dalam berbagai kegiatan melalui organisasi mahasiswa dan pernah menjadi asisten laboratorium.
          </p>
          <p className="text-xl text-black dark:text-zinc-50">
            <strong>Hobby:</strong> Bermain Game, Programming dan Basket
          </p>
        </div>
      </main>
    </div>
  );
}