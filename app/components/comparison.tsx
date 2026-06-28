import Image from 'next/image';

const items = [
  'React Expert',
  'Pixel Perfect',
  'TypeScript Proficiency',
  'Clean, Maintainable Code',
  'Performance Optimization',
  'Responsive Website',
  'UI Design Proficiency (Figma)',
];

export default function Comparison() {
  return (
    <section className='bg-base-black px-30 py-20'>
      {/* Judul */}
      <div className='text-center'>
        <h2 className='text-[40px] font-bold tracking-tight text-base-white'>
          Choose Wisely, Get Quality Results
        </h2>
        <p className='mt-2 text-neutral-400'>
          Make the right choice for interfaces that are fast, reliable, and
          visually sharp.
        </p>
      </div>

      {/* Dua kartu */}
      <div className='mt-12 flex gap-6'>
        {/* With Me */}
        <div className='flex-1 rounded-2xl bg-gradient-to-br from-primary-200 to-primary-100 p-6'>
          <h3 className='mb-6 text-[24px] font-bold text-base-white'>
            With Me
          </h3>
          <div className='flex flex-col gap-3'>
            {items.map((item) => (
              <div
                key={item}
                className='flex items-center gap-3 rounded-lg bg-base-black/20 px-4 py-3 text-base-white'
              >
                <Image src='/star.png' alt='' width={20} height={20} />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Other */}
        <div className='flex-1 rounded-2xl border border-neutral-400/20 p-6'>
          <h3 className='mb-6 text-[24px] font-bold text-base-white'>Other</h3>
          <div className='flex flex-col gap-3'>
            {items.map((item) => (
              <div
                key={item}
                className='flex items-center gap-3 rounded-lg bg-neutral-400/5 px-4 py-3 text-neutral-400'
              >
                <Image src='/logo-cross.png' alt='' width={20} height={20} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
