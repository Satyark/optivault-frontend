import LayoutComponents from '@/components/layout/LayoutComponents'
import Head from 'next/head'
import React from 'react'

const faqs = [
  { question: 'What is a vault?', answer: 'Placeholder answer one.' },
  { question: 'Which networks are supported?', answer: 'Placeholder answer two.' },
  { question: 'Are there fees?', answer: 'Placeholder answer three.' },
  { question: 'How do I contact support?', answer: 'Placeholder answer four.' },
]

/*
 * FAQ items are native <details>/<summary> elements (Baseline Widely available):
 * - Keyboard: summary is focusable and toggles with Enter/Space, no JS needed.
 * - Screen readers: summary is exposed as a button with its expanded/collapsed state.
 * - Closed answers stay findable with the browser's find-in-page, which opens the item.
 * Items are independent (no `name`), so several answers can be open at once for comparison.
 *
 * The slide animation uses ::details-content, interpolate-size and transition-behavior.
 * It is a progressive enhancement: browsers without them open and close instantly.
 * It only runs when the user has not asked for reduced motion.
 */
const detailsClasses = [
  'group border-b border-gray-700 border-opacity-70',
  '[&::details-content]:overflow-clip',
  '[&::details-content]:[contain:layout]',
  '[&::details-content]:[interpolate-size:allow-keywords]',
  '[&:not([open])::details-content]:[block-size:0]',
  'motion-safe:[&::details-content]:[transition:block-size_0.3s_ease-in-out,content-visibility_0.3s_ease-in-out_allow-discrete]',
].join(' ')

const Support = () => {
  return (
    <LayoutComponents>
      <Head>
        <title>Support | OptiVault</title>
      </Head>

      <div className='w-full flex flex-col justify-center items-start py-[70px] pl-[20px] md:pl-[120px] border-b border-gray-700 border-opacity-70 font-semibold'>
        <h1 className='text-6xl'>Support</h1>
        <p className='text-[20px] text-gray-400'>Answers to common questions</p>
      </div>

      <div className='flex w-full md:px-[70px] flex-col'>
        <section
          aria-labelledby='faq-heading'
          className='md:px-[30px] md:border-r md:border-l border-gray-700 border-opacity-70 mx-4 md:mx-10 pt-10 pb-10'
        >
          <h2 id='faq-heading' className='text-2xl font-semibold mb-6'>
            Frequently asked questions
          </h2>

          <div className='border-t border-gray-700 border-opacity-70'>
            {faqs.map(({ question, answer }) => (
              <details key={question} className={detailsClasses}>
                {/* No heading inside summary: some screen readers drop heading semantics inside it */}
                <summary className='flex items-center gap-3 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-lg font-semibold transition-colors duration-300 hover:text-[#15fe86] focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'>
                  {/* Chevron sits right before the label; points right when closed, down when open */}
                  <svg
                    aria-hidden='true'
                    focusable='false'
                    viewBox='0 0 20 20'
                    className='size-5 shrink-0 text-[#15fe86] -rotate-90 group-open:rotate-0 motion-safe:transition-transform motion-safe:duration-200'
                  >
                    <path
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M5 7.5l5 5 5-5'
                    />
                  </svg>
                  {question}
                </summary>
                <p className='pb-5 pl-8 text-gray-400'>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </LayoutComponents>
  )
}

export default Support
