import Image from 'next/image';

export default function Stats() {
  return (
    <section className='bg-base-black px-30 py-20'>
      {/* Judul */}
      <h2 className='text-[40px] font-bold tracking-tight text-base-white'>
        Proven Numbers. Real Impact.
      </h2>
      <p className='mt-2 text-neutral-400'>
        From shipped products to years of experience
      </p>

      {/* Container 3 stat */}
      <div className='mt-12 flex max-w-[1200px] flex-col gap-6'>
        {/* Stat 1 */}
        <div className='flex items-center justify-between border-b border-neutral-400/20 pb-6'>
          <div className='flex items-center gap-4'>
            <span className='w-[200px] text-[64px] font-bold text-base-white'>
              2+
            </span>
          </div>
          <p className='text-[20px] font-medium text-base-white'>
            Years <br /> Experience
          </p>
          <Image
            src='/foto-orang1.png'
            alt=''
            width={80}
            height={64}
            className='rounded-lg object-cover'
          />
        </div>

        {/* Stat 2 */}
        <div className='flex items-center justify-between border-b border-neutral-400/20 pb-6'>
          <div className='flex items-center gap-4'>
            <span className='w-[200px] text-[64px] font-bold text-base-white'>
              99%
            </span>
          </div>
          <p className='text-[20px] font-medium text-base-white'>
            Client <br /> Satisfaction
          </p>
          <Image
            src='/foto-orang2.png'
            alt=''
            width={80}
            height={64}
            className='rounded-lg object-cover'
          />
        </div>

        {/* Stat 3 */}
        <div className='flex items-center justify-between pb-6'>
          <div className='flex items-center gap-4'>
            <span className='w-[200px] text-[64px] font-bold text-base-white'>
              12+
            </span>
          </div>
          <p className='text-[20px] font-medium text-base-white'>
            Project <br /> Delivered
          </p>
          <Image
            src='/foto-orang3.png'
            alt=''
            width={80}
            height={64}
            className='rounded-lg object-cover'
          />
        </div>
      </div>
    </section>
  );
}
