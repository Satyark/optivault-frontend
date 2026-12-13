import LayoutComponents from '@/components/layout/LayoutComponents'
import Head from 'next/head'
import React, { useId } from 'react'

const faqs = [
  { question: 'What is a vault?', answer: 'Placeholder answer one.' },
  { question: 'Which networks are supported?', answer: 'Placeholder answer two.' },
  { question: 'Are there fees?', answer: 'Placeholder answer three.' },
  { question: 'How do I contact support?', answer: 'Placeholder answer four.' },
]

const Support = () => {
  const faqHeadingId = useId();

  return (
    <LayoutComponents>
      <Head>
        <title>Support | OptiVault</title>
      </Head>

      <div className='w-full flex flex-col justify-center items-start py-[70px] pl-[20px] md:pl-[120px] border-b border-gray-700 border-opacity-70 font-semibold'>
        <h1 className='text-6xl'>Support</h1>
        <p className='text-[20px] text-gray-500'>Answers to common questions</p>
      </div>

      <div className='flex w-full md:px-[70px] flex-col'>
        <section
          aria-labelledby={faqHeadingId}
          className='md:px-[30px] md:border-r md:border-l border-gray-700 border-opacity-70 mx-4 md:mx-10 py-10'
        >
          <h2 id={faqHeadingId} className='text-2xl font-semibold mb-6'>
            Frequently asked questions
          </h2>

          <div className='border-t border-gray-700 border-opacity-70'>
            {faqs.map(({ question, answer }) => (
              <details
                key={question}
                className='group border-b border-gray-700 border-opacity-70'
              >
                <summary
                  className='flex items-center justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-lg font-semibold hover:text-[#15fe86] group-open:text-[#15fe86] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                >
                  {question}
                  <svg
                    aria-hidden='true'
                    focusable='false'
                    viewBox='0 0 20 20'
                    width='20'
                    height='20'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    className='shrink-0 motion-safe:transition-transform motion-safe:duration-200 group-open:rotate-180'
                  >
                    <path d='M5 8l5 5 5-5' strokeLinecap='round' strokeLinejoin='round' />
                  </svg>
                </summary>
                <p className='pb-5 text-gray-400'>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </LayoutComponents>
  )
}

export default Support
