import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className='flex h-20 items-center justify-between px-30'>
      {/* 1. Logo kiri */}
      <div className='flex items-center gap-2'>
        <Image src='/star.png' alt='Edwin logo' width={43} height={43} />
        <span className='font-bold text-base-white'>Edwin</span>
      </div>

      {/* 2. Menu tengah */}
      <div className='flex items-center gap-8 rounded-full border border-neutral-400/40 px-6 py-3'>
        <a href='#home' className='text-sm font-medium text-base-white'>
          Home
        </a>
        <a href='#about' className='text-sm font-medium text-base-white'>
          About
        </a>
        <a href='#skill' className='text-sm font-medium text-base-white'>
          Skill
        </a>
        <a href='#projects' className='text-sm font-medium text-base-white'>
          Projects
        </a>
        <a href='#faq' className='text-sm font-medium text-base-white'>
          FAQ
        </a>
      </div>

      {/* 3. Tombol kanan */}

      <a
        href='#contact'
        className='rounded-md bg-base-white px-5 py-2.5 font-semibold text-base-black'
      >
        Get in Touch
      </a>
    </nav>
  );
}
