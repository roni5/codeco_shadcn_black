'use client'

import { useState, useEffect } from 'react'
import { motion } from "framer-motion";
import './scrolling.css'
//import HeaderNav from '@/components/HeaderNav'
//import Pricing from '@/components/Pricing'
import Services from '@/components/services'
import FourSection from '@/components/Four-Features-Section'
import DarkFooter from '@/components/dark-footer'
import DarkZigzag from '@/components/dark-zigzag'
import DarkSteps from '@/components/DarkSteps'
import DarkStats from '@/components/DarkStats'
import DarkNewsLetter from '@/components/DarkNewsLetter'
import { Reveal } from '@/components/Reveal';

export default function DissolvePage() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  useEffect(() => {
    const headings = document.querySelectorAll('[data-splitting]')

    headings.forEach(h => {
      const text = h.textContent || ''
      h.textContent = ''

      text.split('').forEach((char, i) => {
        const span = document.createElement('span')
        span.className = 'char'
        span.style.setProperty('--char-index', i.toString())
        span.textContent = char
        h.appendChild(span)
      })
    })

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          entry.target.setAttribute(
            'data-scroll',
            entry.isIntersecting ? '' : 'out'
          )
        })
      },
      { threshold: 0.1 }
    )

    headings.forEach(h => observer.observe(h))

    return () => observer.disconnect()
  }, [])

  return (
    <main className="w-full">
      <section className="relative bg-neutral-950 overflow-hidden pt-28 pb-16">
        <div className="container mx-auto px-6">
          {/* HERO GRID */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT: TEXT */}
            <div className="max-w-xl">
              <span className="block mb-4 text-sm font-medium text-neutral-400">
                Frequent authentication
              </span>

              <h1
                data-splitting
                className="mb-6 text-4xl md:text-5xl lg:text-6xl font-medium leading-none text-transparent bg-clip-text bg-linear-to-r from-gray-100 via-gray-200 to-gray-300"
              >
                WeBuild Products That U Will Love
              </h1>

              <p className="mb-10 text-lg leading-relaxed text-neutral-300">
                Transform your workflow with our intuitive platform designed
                for high-performing teams. Ship faster, collaborate better,
                and scale with confidence of a professional.
              </p>

              <div className="relative flex flex-col sm:flex-row gap-4">
                <a
                  href="/"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-neutral-950 bg-linear-to-r from-gray-100 via-gray-200 to-gray-300 rounded-full  hover:shadow-2xl hover:shadow-white/30 transition-all duration-300 group"
                >
                  Get Started
                  <svg
                    className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </a>

                <a
                  href="/"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white border border-neutral-700 rounded-full hover:border-white/50 hover:shadow-2xl hover:shadow-white/30 transition-all duration-300"
                >
                  Watch Demo
                </a>
              </div>
            </div>

            {/* RIGHT: DISSOLVE */}
            <div className="relative justify-self-end w-full max-w-3xl">
              <div className="absolute inset-0 opacity-20 blur-3xl rounded-2xl" />

              <svg
                className="relative w-full h-auto"
                viewBox="0 0 800 600"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <filter id="turbulent-dissolve">
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency=".012"
                    />
                    <feColorMatrix type="luminanceToAlpha" />

                    <feComponentTransfer>
                      <feFuncA type="linear" slope="0">
                        <animate
                          attributeName="slope"
                          values="0;0;0;0;0;0.5;1;1.5;2;2;2;2;2;2;1.5;1;0.5;0"
                          dur="8s"
                          repeatCount="indefinite"
                        />
                      </feFuncA>
                    </feComponentTransfer>

                    <feComponentTransfer>
                      <feFuncA
                        type="discrete"
                        tableValues="0 1"
                      />
                    </feComponentTransfer>

                    <feGaussianBlur stdDeviation="1" />

                    <feComposite
                      operator="in"
                      in="SourceGraphic"
                      result="overlay"
                    />

                    <feImage
                      href="/img/city-bw.png"
                      width="800"
                      height="600"
                      result="underlay"
                    />

                    <feComposite
                      operator="over"
                      in="overlay"
                      in2="underlay"
                    />
                  </filter>
                </defs>

                <image
                  filter="url(#turbulent-dissolve)"
                  href="/img/black-white-wallpape.png"
                  width="800"
                  height="600"
                />
              </svg>
            </div>
          </div> 
        </div>
      </section>
  <section className="relative bg-neutral-950 overflow-hidden">
     <Reveal variant="slideRight" delay={0.1} amount={0.15}>
    <Services />
  </Reveal>

  <Reveal variant="slideLeft" delay={0.1} amount={0.15}>
    <DarkZigzag />
  </Reveal>

  <Reveal variant="scale" delay={0.15} amount={0.2}>
    <DarkSteps />
  </Reveal>

  <Reveal variant="slideLeft" delay={0.1} amount={0.15}>
    <FourSection />
  </Reveal>

  <Reveal variant="elastic" amount={0.3}>
    <DarkStats />
  </Reveal>

  <Reveal variant="scaleUp" amount={0.3}>
    <DarkNewsLetter />
  </Reveal>

  {/* <Reveal variant="fadeIn" amount={0.1}> */}
    <DarkFooter />
  {/* </Reveal> */}
</section>
    </main>
  )
}

