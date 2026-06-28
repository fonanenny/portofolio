'use client';

import Image from 'next/image';

export default function Contact() {
  return (
    <section
      id='contact'
      className="bg-base-black bg-[url('/bg-contact.png')] bg-cover bg-center px-30 py-20"
    >
      <div className='mx-auto flex max-w-[1100px] overflow-hidden rounded-2xl border border-neutral-400/20'>
        {/* Kiri: foto */}
        <div className='w-1/2'>
          <Image
            src='/foto-edwin2.png'
            alt='Edwin Anderson'
            width={500}
            height={600}
            className='h-full w-full object-cover'
          />
        </div>

        {/* Kanan: form */}
        <div className='w-1/2 p-10'>
          <h2 className='text-[32px] font-bold text-base-white'>
            Start a Conversation
          </h2>
          <p className='mt-2 text-neutral-400'>
            I'm open to freelance gigs, collaborations, or even just a casual
            chat.
          </p>

          <div className='mt-8 flex flex-col gap-5'>
            <div className='flex flex-col gap-2'>
              <label className='text-sm font-semibold text-base-white'>
                Name
              </label>
              <input
                type='text'
                placeholder='What should I call you?...'
                className='rounded-lg border border-neutral-400/20 bg-transparent px-4 py-3 text-base-white placeholder:text-neutral-400'
              />
            </div>

            <div className='flex flex-col gap-2'>
              <label className='text-sm font-semibold text-base-white'>
                Email
              </label>
              <input
                type='email'
                placeholder='Where can I reach you?...'
                className='rounded-lg border border-neutral-400/20 bg-transparent px-4 py-3 text-base-white placeholder:text-neutral-400'
              />
            </div>

            <div className='flex flex-col gap-2'>
              <label className='text-sm font-semibold text-base-white'>
                Message
              </label>
              <textarea
                rows={4}
                placeholder='Tell me about your project or just say hi :) ...'
                className='rounded-lg border border-neutral-400/20 bg-transparent px-4 py-3 text-base-white placeholder:text-neutral-400'
              />
            </div>

            <button className='mt-2 rounded-lg bg-base-white py-3 font-semibold text-base-black'>
              Let's Build Something
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
