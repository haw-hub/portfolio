import type { Metadata } from "next";
import { Archivo_Black, Cormorant_Garamond, DM_Sans } from "next/font/google";
import { ScrollAnimations } from "@/components/scroll-animations";
import "./globals.css";
const display=Archivo_Black({weight:"400",subsets:["latin"],variable:"--font-display"});const serif=Cormorant_Garamond({weight:["500","600"],subsets:["latin"],variable:"--font-serif"});const sans=DM_Sans({subsets:["latin"],variable:"--font-sans"});
export const metadata:Metadata={title:"Your Name | Full-Stack Web Developer",description:"Full-stack developer building modern websites, custom web applications, business automation, and AI-powered solutions.",openGraph:{title:"Your Name | Full-Stack Web Developer",description:"Web apps, automation and AI solutions for modern businesses.",type:"website"},twitter:{card:"summary_large_image",title:"Your Name | Full-Stack Web Developer",description:"Web apps, automation and AI solutions."},robots:{index:true,follow:true}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en" className={`${display.variable} ${serif.variable} ${sans.variable}`}><body><ScrollAnimations />{children}</body></html>}
