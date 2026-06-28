'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'What technologies do you work with?',
    a: 'I mainly work with HTML, CSS, JavaScript, and frameworks like React, Next.js, and Vue. I also have experience using Tailwind CSS, TypeScript, and working with APIs.',
  },
  {
    q: 'Do you work on freelance or remote projects?',
    a: 'Yes, I am available for both freelance and remote projects.',
  },
  {
    q: 'Can you convert Figma or Sketch designs into code?',
    a: 'Absolutely. I specialize in turning Figma designs into pixel-perfect, responsive websites.',
  },
  {
    q: 'Do you collaborate with backend developers or teams?',
    a: 'Yes, I work closely with backend developers and cross-functional teams.',
  },
  {
    q: 'Are you available for full-time roles?',
    a: 'Yes, I am open to full-time opportunities that match my skills and goals.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id='faq' className='bg-base-black px-30 py-20'>
      <div className='text-center'>
        <h2 className='text-[40px] font-bold tracking-tight text-base-white'>
          Frequently Asked Questions
        </h2>
        <p className='mt-2 text-neutral-400'>
          Got questions? Here are the answers to the ones we get asked the most.
        </p>
      </div>

      <div className='mx-auto mt-12 flex max-w-[800px] flex-col gap-4'>
        {faqs.map((faq, index) => (
          <div key={faq.q} className='border-b border-neutral-400/20 pb-4'>
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className='flex w-full items-center justify-between text-left text-[18px] font-semibold text-base-white'
            >
              {faq.q}
              <span>{openIndex === index ? '−' : '+'}</span>
            </button>
            {openIndex === index && (
              <p className='mt-3 text-neutral-400'>{faq.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
