import Image from 'next/image';

const testimonials = [
  { logo: '/logo-airbnb.png', name: 'airbnb' },
  { logo: '/logo-coinbase.png', name: 'coinbase' },
  { logo: '/logo-webflow.png', name: 'webflow' },
];

export default function Testimonials() {
  return (
    <section className='bg-base-black px-30 py-20'>
      <div className='text-center'>
        <h2 className='text-[40px] font-bold tracking-tight text-base-white'>
          Trusted by Teams, Valued by Clients
        </h2>
        <p className='mt-2 text-neutral-400'>
          A few kind words from the people behind the projects Edwin helped
          bring to life.
        </p>
      </div>

      <div className='mt-12 grid grid-cols-3 gap-6'>
        {testimonials.map((t) => (
          <div
            key={t.name}
            className='flex flex-col gap-4 rounded-2xl border border-neutral-400/20 p-6'
          >
            <Image
              src={t.logo}
              alt={t.name}
              width={120}
              height={32}
              className='object-contain'
            />
            <div className='flex gap-1'>
              {[...Array(5)].map((_, i) => (
                <Image
                  key={i}
                  src='/logo-yellowstar.png'
                  alt=''
                  width={20}
                  height={20}
                />
              ))}
            </div>
            <p className='text-neutral-400'>
              "Edwin delivered clean and efficient code that made our app load
              faster and feel smoother. He's a pleasure to work with."
            </p>
            <div className='mt-auto'>
              <p className='font-semibold text-base-white'>Sarah Liem</p>
              <p className='text-sm text-neutral-400'>
                Product Manager at Techlynk
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
