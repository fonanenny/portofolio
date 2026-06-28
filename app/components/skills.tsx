import Image from 'next/image';

const logos = [
  { src: '/logo-html.png', name: 'HTML' },
  { src: '/logo-css.png', name: 'CSS' },
  { src: '/logo-js.png', name: 'Javascript' },
  { src: '/logo-ts.png', name: 'Typescript' },
  { src: '/logo-sequelize.png', name: 'Sequelize' },
  { src: '/logo-mongo.png', name: 'Mongo DB' },
];

export default function Skills() {
  return (
    <section id='skill' className='bg-base-black px-30 py-20'>
      {/* Judul */}
      <div className='text-center'>
        <h2 className='text-[40px] font-bold tracking-tight text-base-white'>
          Experienced in Web & App Development
        </h2>
        <p className='mt-2 text-neutral-400'>
          I create user-focused websites that look good, work well, and feel
          right.
        </p>
      </div>

      {/* Konten: grid logo + quote card */}
      <div className='mt-12 flex gap-6'>
        {/* Grid 6 logo */}
        <div className='grid flex-1 grid-cols-3 gap-4'>
          {logos.map((logo) => (
            <div
              key={logo.name}
              className='flex flex-col items-center justify-center gap-3 rounded-2xl border border-neutral-400/20 py-8'
            >
              <Image src={logo.src} alt={logo.name} width={48} height={48} />
              <span className='text-base-white'>{logo.name}</span>
            </div>
          ))}
        </div>

        {/* Quote card */}
        <div className='flex w-[380px] flex-col justify-between rounded-2xl bg-gradient-to-br from-primary-200 to-primary-100 p-8'>
          <p className='text-[24px] font-bold text-base-white'>
            "Programming is the art of telling another human what you want the
            computer to do."
          </p>
          <p className='mt-4 text-base-white'>— Donald Knuth</p>
          <button className='mt-6 rounded-md bg-base-white py-3 font-semibold text-base-black'>
            Let's Build Something
          </button>
        </div>
      </div>
    </section>
  );
}
