import Image from 'next/image';

const projects = [
  { img: '/project-1.png', title: 'Portofolio 1', year: '2025' },
  { img: '/project-2.png', title: 'Portofolio 2', year: '2025' },
  { img: '/project-3.png', title: 'Portofolio 3', year: '2025' },
];

export default function Projects() {
  return (
    <section id='projects' className='bg-base-black px-30 py-20'>
      <div className='text-center'>
        <h2 className='text-[40px] font-bold tracking-tight text-base-white'>
          Frontend in Action
        </h2>
        <p className='mt-2 text-neutral-400'>
          These are hands-on projects where I delivered clean, responsive user
          interfaces.
        </p>
      </div>

      <div className='mt-12 grid grid-cols-3 gap-6'>
        {projects.map((p) => (
          <div key={p.title} className='flex flex-col gap-4'>
            <Image
              src={p.img}
              alt={p.title}
              width={400}
              height={300}
              className='w-full rounded-2xl object-cover'
            />
            <div className='flex items-center justify-between'>
              <div>
                <h3 className='text-[20px] font-bold text-base-white'>
                  {p.title}
                </h3>
                <p className='text-neutral-400'>{p.year}</p>
              </div>
              <span className='flex h-10 w-10 items-center justify-center rounded-full border border-neutral-400/40 text-base-white'>
                →
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
