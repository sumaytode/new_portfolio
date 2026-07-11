'use client';
import { motion, useScroll, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
export function Progress(){const {scrollYProgress}=useScroll();const scaleX=useSpring(scrollYProgress,{stiffness:120,damping:30});return <motion.div style={{scaleX}} className="fixed left-0 top-0 z-[60] h-1 w-full origin-left bg-gradient-to-r from-cyan-300 via-violet-400 to-amber-300"/>}
export function Reveal({children,className=''}:{children:React.ReactNode;className?:string}){return <motion.div initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-80px'}} transition={{duration:.7,ease:[.2,.8,.2,1]}} className={className}>{children}</motion.div>}
export function GsapFloat(){const ref=useRef<HTMLDivElement>(null);useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const tween=gsap.to('.float-card',{y:-36,rotate:2,scrollTrigger:{trigger:ref.current,start:'top bottom',end:'bottom top',scrub:1}});return()=>{tween.kill();};},[]);return <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden"><div className="float-card orb absolute right-[8%] top-40 h-40 w-40 rounded-full bg-cyan-400/35"/><div className="float-card orb absolute left-[8%] top-[45%] h-56 w-56 rounded-full bg-violet-500/30"/></div>}
