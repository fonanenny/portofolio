import Image from 'next/image';
export default function Hero() {
  return (
    <section
      id='home'
      className="relative flex min-h-screen flex-col justify-center bg-[url('/bg-hero.png')] bg-cover bg-center px-30"
    >
      {/* Teks PORTOFOLIO samar di belakang */}
      <span className='pointer-events-none absolute left-1/2 top-1/8 -z-0 -translate-x-1/2 text-[180px] font-bold text-base-white/10'>
        PORTOFOLIO
      </span>

      <div className='flex items-center justify-between'>
        {/* KIRI: Nama */}
        <h1 className='text-[80px] font-bold tracking-tight text-base-white'>
          EDWIN <br /> ANDERSON
        </h1>

        {/* TENGAH: Foto */}
        <div className='relative'>
          <Image
            src='/foto-edwin.png'
            alt='Edwin Anderson'
            width={383}
            height={496}
            className='rounded-t-full'
          />
          <Image
            src='/big-star.png'
            alt=''
            width={126}
            height={126}
            className='absolute -top-4 -right-4'
          />
          {/* Badge bulat */}
          <Image
            src='/front-end.png'
            alt='Frontend Developer Expert'
            width={100}
            height={100}
            className='absolute -bottom-4 -right-4'
          />
        </div>

        {/* KANAN: About me */}
        <div className='w-[313px]'>
          <h2 className='text-2xl font-bold text-base-white'>About me</h2>
          <p className='mt-2 text-base-white'>
            Passionate about frontend development, I focus on crafting digital
            products.
          </p>
          {/* Social icons */}
          <div className='mt-6 flex items-center gap-4'>
            <Image
              src='/sm-facebook.png'
              alt='Facebook'
              width={48}
              height={48}
            />
            <Image
              src='/sm-instagram.png'
              alt='Instagram'
              width={48}
              height={48}
            />
            <Image
              src='/sm-linkedIn.png'
              alt='LinkedIn'
              width={48}
              height={48}
            />
            <Image src='/sm-tiktok.png' alt='TikTok' width={48} height={48} />
          </div>
        </div>
      </div>
    </section>
  );
}
