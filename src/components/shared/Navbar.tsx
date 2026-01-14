"use client";
import React, { use } from "react";
import Link from "next/link";
import { House, BookMarked, LogIn, Settings } from "lucide-react";
import { useState, useEffect } from "react";


const Navbar: React.FC = () => {
    const [isScroll, setIsScroll] = useState(false);
    const handleScroll = () => {
        const scrolled = window.scrollY;
        setIsScroll(scrolled > 250);
    };

    useEffect(() => {
        handleScroll();
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    return (
        <header className={'fixed top-0 left-0 right-0 z-50 bg-white transition-all ease-linear ${isScroll ? "bg-primary py-1" : "py-2"}'}>
            <div className="container mx-auto items-center flex gap-6">
                <h1 className={'text-3xl font-bold my-4 text-primary ${isScroll ? "text-white" : "text-primary"'}>JobSync</h1>
                <nav className="ml-auto">
                    <ul className="flex items-center gap-8">
                        <li>
                            <Link href="/" className={'flex gap-2 items-center font-bold text-lg text-primary hover:text-primary-hover transition-all ease-in ${isScroll ? "text-white" : "text-primary"}'}><House className="#54668E" />Inicio</Link>
                        </li>
                        <li>
                            <a href="/about" className={'flex gap-2 items-center font-bold text-lg text-primary hover:text-primary-hover transition-all ease-in ${isScroll ? "text-white" : "text-primary"}'}><BookMarked className="#54668E" />Acerca de</a>
                        </li>
                        <li>
                            <button className={'flex gap-2 items-center font-bold text-lg text-primary cursor-pointer hover:text-primary-hover transition-all ease-in ${isScroll ? "text-white" : "text-primary"}'}>
                                <Settings className="#54668E" /> Ajustes
                            </button>
                        </li>
                        <li>
                            <a href="/Login" className={'flex gap-2 items-center font-bold text-lg text-primary hover:text-primary-hover transition-all ease-in ${isScroll ? "text-white" : "text-primary"}'}><LogIn className="#54668E" />Iniciar Sesión</a>
                        </li>
                    </ul>
                </nav>
            </div >
        </header >
    );
}

export default Navbar;