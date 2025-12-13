'use client'
import { useEffect, useRef } from 'react'

export default function DarkZigzag() {
  const cardsRef = useRef<HTMLDivElement[]>([])
  const activeIndex = useRef(0)

  useEffect(() => {
    let frameId: number
    let scale = 1
    let direction: 1 | -1 = 1

    const animate = () => {
      const card = cardsRef.current[activeIndex.current]
      if (!card) return

      scale += 0.0004 * direction

      if (scale >= 1.04) direction = -1
      if (scale <= 1) {
        card.style.transform = 'scale(1)'
        scale = 1
        direction = 1

        activeIndex.current =
          (activeIndex.current + 1) % cardsRef.current.length
      } else {
        card.style.transform = `scale(${scale})`
      }

      frameId = requestAnimationFrame(animate)
    }

    frameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameId)
  }, [])

  return (
    <div>
      <section className="p-4 lg:p-8 py-16 md:py-32 text-neutral-50 bg-neutral-950">
        <div className="container mx-auto space-y-12">

          <div
            ref={el => (cardsRef.current[0] = el!)}
            className="flex flex-col overflow-hidden rounded-md shadow-sm lg:flex-row"
          >
            <img
              src="/img/blackwhitetubes.jpeg"
              alt=""
              className="h-80 aspect-video"
            />
            <div className="flex flex-col justify-center flex-1 p-6">
              <span className="text-xs uppercase">Business Ready Apps</span>
              <h3 className="text-3xl font-bold">
                We're not reinventing the wheel
              </h3>
              <p className="my-6">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
              <button className="self-start">Action</button>
            </div>
          </div>

          <div
            ref={el => (cardsRef.current[1] = el!)}
            className="flex flex-col overflow-hidden rounded-md shadow-sm lg:flex-row-reverse"
          >
            <img
              src="/img/blackwhitetubes.jpeg"
              alt=""
              className="h-80 aspect-video"
            />
            <div className="flex flex-col justify-center flex-1 p-6">
              <span className="text-xs uppercase">Business Ready Apps</span>
              <h3 className="text-3xl font-bold">
                We're not reinventing the wheel
              </h3>
              <p className="my-6">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
              <button className="self-start">Action</button>
            </div>
          </div>

          <div
            ref={el => (cardsRef.current[2] = el!)}
            className="flex flex-col overflow-hidden rounded-md shadow-sm lg:flex-row"
          >
            <img
              src="https://images.unsplash.com/photo-1762278804698-fc25d03b69e7?q=80&w=1632&auto=format&fit=crop"
              alt=""
              className="h-80 aspect-video"
            />
            <div className="flex flex-col justify-center flex-1 p-6">
              <span className="text-xs uppercase">Business Ready Apps</span>
              <h3 className="text-3xl font-bold">
                We're not reinventing the wheel
              </h3>
              <p className="my-6">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
              <button className="self-start">Action</button>
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}

// 'use client'
// import { useEffect, useRef } from 'react'

// export default function DarkZigzag() {
//   const cardRefs = useRef<HTMLDivElement[]>([])

//   useEffect(() => {
//     const rafIds: number[] = []

//     cardRefs.current.forEach((card, index) => {
//       if (!card) return

//       let scale = 1
//       let dir = 1

//       const tick = () => {
//         scale += 0.0008 * dir

//         if (scale > 1.03) dir = -1
//         if (scale < 0.97) dir = 1

//         card.style.transform = `scale(${scale})`
//         rafIds[index] = requestAnimationFrame(tick)
//       }

//       tick()
//     })

//     return () => rafIds.forEach(id => cancelAnimationFrame(id))
//   }, [])

//   return (
//     <div>
//       <section className="p-4 lg:p-8 py-16 md:py-32 text-neutral-50 bg-neutral-950 gap-6">
//         <div className="container mx-auto space-y-12">
          
//           <div
//             ref={el => (cardRefs.current[0] = el!)}
//             className="flex flex-col overflow-hidden rounded-md shadow-sm lg:flex-row"
//           >
//             <img
//               src="/img/blackwhitetubes.jpeg"
//               alt=""
//               className="h-80 aspect-video"
//             />
//             <div className="flex flex-col justify-center flex-1 p-6">
//               <span className="text-xs uppercase">Business Ready Apps</span>
//               <h3 className="text-3xl font-bold">
//                 We're not reinventing the wheel
//               </h3>
//               <p className="my-6">
//                 Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor
//                 aliquam possimus quas, error esse quos.
//               </p>
//               <button type="button" className="self-start">
//                 Action
//               </button>
//             </div>
//           </div>

//           <div
//             ref={el => (cardRefs.current[1] = el!)}
//             className="flex flex-col overflow-hidden rounded-md shadow-sm lg:flex-row-reverse"
//           >
//             <img
//               src="/img/blackwhitetubes.jpeg"
//               alt="black white tubes"
//               className="h-80 aspect-video"
//             />
//             <div className="flex flex-col justify-center flex-1 p-6">
//               <span className="text-xs uppercase">Business Ready Apps</span>
//               <h3 className="text-3xl font-bold">
//                 We're not reinventing the wheel
//               </h3>
//               <p className="my-6">
//                 Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor
//                 aliquam possimus quas, error esse quos.
//               </p>
//               <button type="button" className="self-start">
//                 Action
//               </button>
//             </div>
//           </div>

//           <div
//             ref={el => (cardRefs.current[2] = el!)}
//             className="flex flex-col overflow-hidden rounded-md shadow-sm lg:flex-row"
//           >
//             <img
//               src="https://images.unsplash.com/photo-1762278804698-fc25d03b69e7?q=80&w=1632&auto=format&fit=crop"
//               alt=""
//               className="h-80 aspect-video"
//             />
//             <div className="flex flex-col justify-center flex-1 p-6">
//               <span className="text-xs uppercase">Business Ready Apps</span>
//               <h3 className="text-3xl font-bold">
//                 We're not reinventing the wheel
//               </h3>
//               <p className="my-6">
//                 Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor
//                 aliquam possimus quas, error esse quos.
//               </p>
//               <button type="button" className="self-start">
//                 Action
//               </button>
//             </div>
//           </div>

//         </div>
//       </section>
//     </div>
//   )
// }

// 'use client'
// import { useEffect, useRef } from 'react'

// export default function DarkZigzag() {
//   const sections = [
//     {
//       img: '/img/blackwhitetubes.jpeg',
//       title: "We're not reinventing the wheel",
//       subtitle: 'Business Ready Apps',
//       description:
//         'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor aliquam possimus quas, error esse quos.',
//       reverse: false,
//     },
//     {
//       img: '/img/blackwhitetubes.jpeg',
//       title: "We're not reinventing the wheel",
//       subtitle: 'Business Ready Apps',
//       description:
//         'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor aliquam possimus quas, error esse quos.',
//       reverse: true,
//     },
//     {
//       img:
//         'https://images.unsplash.com/photo-1762278804698-fc25d03b69e7?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&w=640&h=480&q=80',
//       title: "We're not reinventing the wheel",
//       subtitle: 'Business Ready Apps',
//       description:
//         'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor aliquam possimus quas, error esse quos.',
//       reverse: false,
//     },
//   ]

//   const cardRefs = useRef<HTMLDivElement[]>([])

//   useEffect(() => {
//     const animations: number[] = []

//     cardRefs.current.forEach((card, i) => {
//       if (!card) return
//       let scale = 1
//       let rotate = 0
//       let scaleDir = 1
//       let rotateDir = 1

//       const animate = () => {
//         scale += 0.002 * scaleDir
//         rotate += 0.1 * rotateDir

//         if (scale > 1.05 || scale < 0.95) scaleDir *= -1
//         if (rotate > 2 || rotate < -2) rotateDir *= -1

//         card.style.transform = `scale(${scale}) rotate(${rotate}deg)`
//         animations[i] = requestAnimationFrame(animate)
//       }

//       animate()
//     })

//     return () => animations.forEach((id) => cancelAnimationFrame(id))
//   }, [])

//   return (
//     <div>
//       <section className="p-4 lg:p-8 py-16 md:py-32 text-neutral-50 bg-neutral-950 dark:text-gray-800 gap-6">
//         <div className="container mx-auto space-y-12">
//           {sections.map((section, index) => (
//             <div
//               key={index}
//               ref={(el) => (cardRefs.current[index] = el!)}
//               className={`flex flex-col overflow-hidden rounded-md shadow-sm ${
//                 section.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
//               }`}
//             >
//               <img
//                 src={section.img}
//                 alt={section.title}
//                 className="h-80 dark:bg-gray-500 aspect-video"
//               />
//               <div className="flex flex-col justify-center flex-1 p-6 dark:bg-gray-50">
//                 <span className="text-xs uppercase dark:text-gray-600">{section.subtitle}</span>
//                 <h3 className="text-3xl font-bold">{section.title}</h3>
//                 <p className="my-6 dark:text-gray-600">{section.description}</p>
//                 <button type="button" className="self-start">
//                   Action
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   )
// }

// 'use client'
// import { useEffect, useRef } from 'react'

// export default function DarkZigzag() {
//   const sections = [
//     {
//       img: '/img/blackwhitetubes.jpeg',
//       title: "We're not reinventing the wheel",
//       subtitle: 'Business Ready Apps',
//       description:
//         'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor aliquam possimus quas, error esse quos.',
//       reverse: false,
//     },
//     {
//       img: '/img/blackwhitetubes.jpeg',
//       title: "We're not reinventing the wheel",
//       subtitle: 'Business Ready Apps',
//       description:
//         'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor aliquam possimus quas, error esse quos.',
//       reverse: true,
//     },
//     {
//       img:
//         'https://images.unsplash.com/photo-1762278804698-fc25d03b69e7?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&w=640&h=480&q=80',
//       title: "We're not reinventing the wheel",
//       subtitle: 'Business Ready Apps',
//       description:
//         'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor aliquam possimus quas, error esse quos.',
//       reverse: false,
//     },
//   ]

//   const refs = useRef<HTMLDivElement[]>([])

//   useEffect(() => {
//     const cards = refs.current
//     const animations: number[] = []

//     cards.forEach((card, i) => {
//       let scaleDirection = 1
//       let rotationDirection = 1
//       let scale = 1
//       let rotate = 0

//       const animate = () => {
//         if (!card) return
//         scale += 0.002 * scaleDirection
//         rotate += 0.1 * rotationDirection

//         if (scale > 1.05 || scale < 0.95) scaleDirection *= -1
//         if (rotate > 2 || rotate < -2) rotationDirection *= -1

//         card.style.transform = `scale(${scale}) rotate(${rotate}deg)`
//         animations[i] = requestAnimationFrame(animate)
//       }

//       animate()
//     })

//     return () => {
//       animations.forEach((id) => cancelAnimationFrame(id))
//     }
//   }, [])

//   return (
//     <div>
//       <section className="p-4 lg:p-8 py-16 md:py-32 text-neutral-50 bg-neutral-950 dark:text-gray-800 gap-6">
//         <div className="container mx-auto space-y-12">
//           {sections.map((section, index) => (
//             <div
//               key={index}
//               ref={(el) => (refs.current[index] = el!)}
//               className={`flex flex-col overflow-hidden rounded-md shadow-sm ${
//                 section.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
//               }`}
//             >
//               <img
//                 src={section.img}
//                 alt={section.title}
//                 className="h-80 dark:bg-gray-500 aspect-video"
//               />
//               <div className="flex flex-col justify-center flex-1 p-6 dark:bg-gray-50">
//                 <span className="text-xs uppercase dark:text-gray-600">{section.subtitle}</span>
//                 <h3 className="text-3xl font-bold">{section.title}</h3>
//                 <p className="my-6 dark:text-gray-600">{section.description}</p>
//                 <button type="button" className="self-start">
//                   Action
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   )
// }

// 'use client'
// import { useState } from 'react'

// export default function DarkZigzag() {
//   const [activeFeature, setActiveFeature] = useState<number | null>(null)

//   const sections = [
//     {
//       img: '/img/blackwhitetubes.jpeg',
//       title: "We're not reinventing the wheel",
//       subtitle: 'Business Ready Apps',
//       description:
//         'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor aliquam possimus quas, error esse quos.',
//       reverse: false,
//     },
//     {
//       img: '/img/blackwhitetubes.jpeg',
//       title: "We're not reinventing the wheel",
//       subtitle: 'Business Ready Apps',
//       description:
//         'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor aliquam possimus quas, error esse quos.',
//       reverse: true,
//     },
//     {
//       img:
//         'https://images.unsplash.com/photo-1762278804698-fc25d03b69e7?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&w=640&h=480&q=80',
//       title: "We're not reinventing the wheel",
//       subtitle: 'Business Ready Apps',
//       description:
//         'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor aliquam possimus quas, error esse quos.',
//       reverse: false,
//     },
//   ]

//   return (
//     <div>
//       <section className="p-4 lg:p-8 py-16 md:py-32 text-neutral-50 bg-neutral-950 dark:text-gray-800 gap-6">
//         <div className="container mx-auto space-y-12">
//           {sections.map((section, index) => (
//             <div
//               key={index}
//               className={`flex flex-col overflow-hidden rounded-md shadow-sm transition-all duration-500 ${
//                 section.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
//               } ${activeFeature === index ? 'scale-105 shadow-xl' : 'scale-100'}`}
//               onClick={() => setActiveFeature(index)}
//               onMouseEnter={() => setActiveFeature(index)}
//               onMouseLeave={() => setActiveFeature(null)}
//             >
//               <img
//                 src={section.img}
//                 alt={section.title}
//                 className="h-80 dark:bg-gray-500 aspect-video"
//               />
//               <div className="flex flex-col justify-center flex-1 p-6 dark:bg-gray-50">
//                 <span className="text-xs uppercase dark:text-gray-600">{section.subtitle}</span>
//                 <h3 className="text-3xl font-bold">{section.title}</h3>
//                 <p className="my-6 dark:text-gray-600">{section.description}</p>
//                 <button type="button" className="self-start">
//                   Action
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   )
// }

// 'use client'
// import { useState } from 'react'

// const features = [
//   {
//     title: "We're not reinventing the wheel",
//     subtitle: 'Business Ready Apps',
//     description:
//       'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor aliquam possimus quas, error esse quos.',
//     image: '/img/blackwhitetubes.jpeg',
//   },
//   {
//     title: "We're not reinventing the wheel",
//     subtitle: 'Business Ready Apps',
//     description:
//       'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor aliquam possimus quas, error esse quos.',
//     image: '/img/blackwhitetubes.jpeg',
//   },
//   {
//     title: "We're not reinventing the wheel",
//     subtitle: 'Business Ready Apps',
//     description:
//       'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor aliquam possimus quas, error esse quos.',
//     image:
//       'https://images.unsplash.com/photo-1762278804698-fc25d03b69e7?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&w=640&h=480&q=80',
//   },
// ]

// export default function DarkZigzag() {
//   const [activeFeature, setActiveFeature] = useState<number | null>(null)

//   return (
//     <section className="p-4 lg:p-8 py-16 md:py-32 text-neutral-50 bg-neutral-950 gap-6">
//       <div className="container mx-auto space-y-12">
//         {features.map((feature, index) => (
//           <div
//             key={index}
//             className={`group relative flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl cursor-pointer transition-all duration-500 ${
//               index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
//             } ${activeFeature === index ? 'scale-105 shadow-xl rotate-1' : 'scale-100 rotate-0'}`}
//             onClick={() => setActiveFeature(index)}
//             onMouseEnter={() => setActiveFeature(index)}
//             onMouseLeave={() => setActiveFeature(null)}
//           >
//             <img
//               src={feature.image}
//               alt={feature.title}
//               className="h-80 aspect-video object-cover"
//             />
//             <div className="flex flex-col justify-center flex-1 p-6 bg-gray-50 dark:bg-gray-50">
//               <span className="text-xs uppercase text-gray-600">{feature.subtitle}</span>
//               <h3 className="text-3xl font-bold mt-2">{feature.title}</h3>
//               <p className="my-6 text-gray-600">{feature.description}</p>
//               <button type="button" className="self-start">
//                 Action
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   )
// }

// export default function DarkZigzag() {
//   return (
//     <div>
//       <section className="p-4 lg:p-8 py-16 md:py-32 text-neutral-50 bg-neutral-950 dark:text-gray-800 gap-6">
//         <div className="container mx-auto space-y-12">
//           <div className="flex flex-col overflow-hidden rounded-md shadow-sm drop-shadow-amber-50 lg:flex-row">
//             <img
//               src="/img/blackwhitetubes.jpeg"
//               alt=""
//               className="h-80 dark:bg-gray-500 aspect-video"
//             />
//             <div className="flex flex-col justify-center flex-1 p-6 dark:bg-gray-50">
//               <span className="text-xs uppercase text-white-600">
//                 Business Ready Apps
//               </span>
//               <h3 className="text-3xl font-bold">
//                 We're not reinventing the wheel
//               </h3>
//               <p className="my-6 dark:text-gray-600">
//                 Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor
//                 aliquam possimus quas, error esse quos.
//               </p>
//               <button type="button" className="self-start">
//                 Action
//               </button>
//             </div>
//           </div>
//           <div className="flex flex-col overflow-hidden rounded-md shadow-sm lg:flex-row-reverse">
//             <img
//               src="/img/blackwhitetubes.jpeg"
//               alt="black white tubes"
//               className="h-80 dark:bg-gray-500 aspect-video"
//             />
//             <div className="flex flex-col justify-center flex-1 p-6 dark:bg-gray-50">
//               <span className="text-xs uppercase dark:text-gray-600">
//                 Business Ready Apps
//               </span>
//               <h3 className="text-3xl font-bold">
//                 We're not reinventing the wheel
//               </h3>
//               <p className="my-6 dark:text-gray-600">
//                 Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor
//                 aliquam possimus quas, error esse quos.
//               </p>
//               <button type="button" className="self-start">
//                 Action
//               </button>
//             </div>
//           </div>
//           <div className="flex flex-col overflow-hidden rounded-md shadow-sm lg:flex-row">
//             <img
//               src="https://images.unsplash.com/photo-1762278804698-fc25d03b69e7?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&w=640&h=480&q=80"
//               alt=""
//               className="h-80 dark:bg-gray-500 aspect-video"
//             />
//             <div className="flex flex-col justify-center flex-1 p-6 dark:bg-gray-50">
//               <span className="text-xs uppercase dark:text-gray-600">
//                 Business Ready Apps
//               </span>
//               <h3 className="text-3xl font-bold">
//                 We're not reinventing the wheel
//               </h3>
//               <p className="my-6 dark:text-gray-600">
//                 Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor
//                 aliquam possimus quas, error esse quos.
//               </p>
//               <button type="button" className="self-start">
//                 Action
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }
