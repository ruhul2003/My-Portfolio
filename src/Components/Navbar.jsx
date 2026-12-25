"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FaFacebook, FaLinkedin, FaGithub } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import { HiMenu, HiX } from "react-icons/hi";
import ThemeToggle from '@/Components/ThemeToggle';

const NAV_LINKS = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' },
    { href: '/services', label: 'Services' },
    { href: '/contact', label: 'Contact' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const router = useRouter();

    // Check auth status on mount or pathname change
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await fetch('/api/auth/status');
                const data = await res.json();
                setIsAdmin(data.authenticated);
            } catch (err) {
                setIsAdmin(false);
            }
        };
        checkAuth();
    }, [pathname]);

    // Track scroll position for subtle header elevation
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 16);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Helper function to check active route
    const isActive = (path) => {
        if (path === '/') return pathname === '/';
        return pathname.startsWith(path);
    };

    const handleLogout = async () => {
        try {
            const res = await fetch('/api/auth/logout', { method: 'POST' });
            const data = await res.json();
            if (data.success) {
                setIsAdmin(false);
                router.push('/');
                router.refresh();
            }
        } catch (err) {
            console.error('Logout error:', err);
        }
    };

    return (
        <header
            className={`w-full fixed top-0 left-0 z-50 backdrop-blur-md transition-all duration-300 ${
                scrolled
                    ? 'bg-[#020617]/88 border-b border-white/10 shadow-lg shadow-black/20'
                    : 'bg-[#020617]/70'
            }`}
        >
            <nav className="w-11/12 md:w-9/12 mx-auto py-5 flex justify-between items-center text-white">

                {/* Logo - Link to Home */}
                <Link href="/" className="flex items-center gap-2.5 group">
                    <div className="relative w-9 h-9 md:w-10 md:h-10 overflow-hidden rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-md shadow-[#C4F000]/10">
                        <Image
                            src="/assets/logo.svg"
                            alt="Ruhul Amin RA Logo"
                            width={40}
                            height={40}
                            className="object-contain w-full h-full"
                        />
                    </div>
                    <div className="hidden sm:flex flex-col leading-none">
                        <span className="text-sm md:text-base font-bold tracking-tight text-slate-900 dark:text-white">
                            Ruhul<span className="text-[#65a30d] dark:text-[#C4F000]">.</span>
                        </span>
                        <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-slate-500 dark:text-zinc-400">
                            Dev
                        </span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <ul className="hidden md:flex gap-8 text-[16px] items-center">
                    {NAV_LINKS.map((item) => {
                        const active = isActive(item.href);
                        return (
                            <li key={item.href} className="relative py-1">
                                <Link
                                    href={item.href}
                                    className={`hover:text-[#C4F000] cursor-pointer transition-colors ${
                                        active ? 'text-[#C4F000] font-medium' : ''
                                    }`}
                                >
                                    {item.label}
                                </Link>
                                {active && (
                                    <motion.span
                                        layoutId="navbar-active-indicator"
                                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                        className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-[#65a30d] dark:bg-[#C4F000]"
                                    />
                                )}
                            </li>
                        );
                    })}
                    {isAdmin && (
                        <li>
                            <Link
                                href="/admin"
                                className={`hover:text-[#C4F000] cursor-pointer transition-colors font-semibold px-3 py-1 rounded border border-[#C4F000]/30 bg-[#C4F000]/10
                                    ${isActive('/admin') ? 'text-[#C4F000] border-[#C4F000]' : 'text-lime-300'}`}
                            >
                                Admin
                            </Link>
                        </li>
                    )}
                </ul>

                {/* Desktop Social & Auth */}
                <div className="hidden md:flex gap-4 text-xl items-center">
                    <ThemeToggle />

                    <a
                        href="https://www.facebook.com/imtiaz.hossain.908347"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaFacebook className="hover:text-[#C4F000] cursor-pointer transition-colors" />
                    </a>

                    <a
                        href="https://www.instagram.com/your_imtiaz_27/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <RiInstagramFill className="hover:text-[#C4F000] cursor-pointer transition-colors" />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/ruhul-amin-web-dev/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaLinkedin className="hover:text-[#C4F000] cursor-pointer transition-colors" />
                    </a>

                    <a
                        href="https://github.com/ruhul2003"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaGithub className="hover:text-[#C4F000] cursor-pointer transition-colors" />
                    </a>

                    {isAdmin ? (
                        <button
                            onClick={handleLogout}
                            className="ml-2 text-xs font-semibold text-red-400 border border-red-400/30 px-3 py-1 rounded bg-red-950/20 cursor-pointer"
                        >
                            Logout
                        </button>
                    ) : (
                        <Link
                            href="/admin/login"
                            className="wave-btn ml-2 text-xs font-semibold text-gray-400 border border-gray-600 px-3 py-1 rounded cursor-pointer"
                        >
                            Login
                        </Link>
                    )}
                </div>

                {/* Mobile Button & Theme Toggle */}
                <div className="flex md:hidden items-center gap-3">
                    <ThemeToggle />
                    <div
                        className="text-3xl cursor-pointer"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <HiX /> : <HiMenu />}
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`md:hidden bg-[#020617]/95 backdrop-blur-sm text-white overflow-hidden transition-all duration-300 
                ${isOpen ? "block py-6" : "hidden"}`}>

                <ul className="flex flex-col items-center gap-6 text-lg">
                    {NAV_LINKS.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={`hover:text-[#C4F000] cursor-pointer transition-colors 
                                    ${isActive(item.href) ? 'text-[#C4F000]' : ''}`}
                                onClick={() => setIsOpen(false)}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                    {isAdmin && (
                        <li>
                            <Link
                                href="/admin"
                                className="text-lime-300 hover:text-[#C4F000]"
                                onClick={() => setIsOpen(false)}
                            >
                                Admin Dashboard
                            </Link>
                        </li>
                    )}
                    <li>
                        {isAdmin ? (
                            <button
                                onClick={() => {
                                    handleLogout();
                                    setIsOpen(false);
                                }}
                                className="text-red-400 font-semibold"
                            >
                                Logout
                            </button>
                        ) : (
                            <Link
                                href="/admin/login"
                                className="text-gray-400 font-semibold"
                                onClick={() => setIsOpen(false)}
                            >
                                Admin Login
                            </Link>
                        )}
                    </li>
                </ul>

                <div className="flex justify-center gap-6 mt-6 text-2xl">
                    <a
                        href="https://www.facebook.com/imtiaz.hossain.908347"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaFacebook className="hover:text-[#C4F000] cursor-pointer transition-colors" />
                    </a>
                    <a
                        href="https://www.instagram.com/your_imtiaz_27/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <RiInstagramFill className="hover:text-[#C4F000] cursor-pointer transition-colors" />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/ruhul-amin-web-dev/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaLinkedin className="hover:text-[#C4F000] cursor-pointer transition-colors" />
                    </a>
                    <a
                        href="https://github.com/ruhul2003"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaGithub className="hover:text-[#C4F000] cursor-pointer transition-colors" />
                    </a>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
