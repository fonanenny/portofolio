import Image from 'next/image';

const experiences = [
  { logos: ['/logo-airbnb.png'], name: 'airbnb' },
  { logos: ['/logo-coinbase.png'], name: 'coinbase' },
  { logos: ['/logo-w.png', '/logo-webflow.png'], name: 'webflow' },
];

const tasks = [
  'Develop responsive and user-friendly web interfaces using modern frontend technologies.',
  'Collaborate with UI/UX designers to turn design mockups into functional components.',
  'Optimize web applications for maximum speed and scalability.',
  'Ensure cross-browser and cross-platform compatibility.',
  'Implement reusable code and component libraries for future use.',
];

export default function Experience() {
  return (
    <section className='bg-base-black px-30 py-20'>
      <div className='text-center'>
        <h2 className='text-[40px] font-bold tracking-tight text-base-white'>
          Years of Building, Learning, and Shipping
        </h2>
        <p className='mt-2 text-neutral-400'>
          Each role has sharpened my ability to build better digital
          experiences, faster.
        </p>
      </div>

      <div className='mt-12 flex flex-col gap-6'>
        {experiences.map((exp) => (
          <div key={exp.name} className='flex items-start gap-4'>
            {/* Dot timeline */}
            <Image
              src='/logo-dotpink.png'
              alt=''
              width={30}
              height={30}
              className='mt-8 shrink-0'
            />

            {/* Kartu */}
            <div className='flex flex-1 gap-12 rounded-2xl border border-neutral-400/20 p-8'>
              {/* Kiri: periode + logo */}
              <div className='w-[200px] shrink-0'>
                <p className='font-semibold text-base-white'>2025 - Present</p>
                <div className='mt-4 flex items-center gap-2'>
                  {exp.logos.map((logo) => (
                    <Image
                      key={logo}
                      src={logo}
                      alt={exp.name}
                      width={40}
                      height={40}
                      className='object-contain'
                    />
                  ))}
                </div>
              </div>

              {/* Kanan: daftar tugas */}
              <ul className='flex flex-col gap-3'>
                {tasks.map((task) => (
                  <li
                    key={task}
                    className='flex items-start gap-3 text-neutral-400'
                  >
                    <span className='text-primary-100'>✦</span>
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
