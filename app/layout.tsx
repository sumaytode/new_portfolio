import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
const inter=Inter({subsets:['latin'],variable:'--font-inter'});const space=Space_Grotesk({subsets:['latin'],variable:'--font-display'});
export const metadata: Metadata={title:'Sumay Tode — Developer Portfolio',description:'World-class frontend developer portfolio for Sumay Tode: web developer, Google Cloud Arcade Trooper, hackathon team leader, and product-minded builder.',openGraph:{title:'Sumay Tode — Developer Portfolio',description:'Premium developer portfolio showcasing projects, achievements, and leadership.',type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={`${inter.variable} ${space.variable}`}><body className="noise">{children}</body></html>}
