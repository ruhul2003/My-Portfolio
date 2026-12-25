"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrash, FaEdit, FaPlus, FaExternalLinkAlt, FaTimes, FaChevronLeft, FaChevronRight, FaTag, FaPause, FaPlay, FaArrowRight } from 'react-icons/fa';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import TechBadge from '@/Components/TechBadge';
import TechIcon from '@/Components/TechIcon';
import { categorizeLegacyTechnologies } from '@/lib/techStackRegistry';
import { FaLayerGroup, FaServer, FaTools } from 'react-icons/fa';

// Module-level persistent cache across client-side page navigation
let memoryProjectsCache = null;
let memoryAdminCache = null;

const getCachedProjects = (allowSessionStorage = false) => {
    if (memoryProjectsCache && Array.isArray(memoryProjectsCache) && memoryProjectsCache.length > 0) {
        return memoryProjectsCache;
    }
    if (allowSessionStorage && typeof window !== 'undefined') {
        try {
            const stored = sessionStorage.getItem('portfolio_projects_cache');
            if (stored) {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    memoryProjectsCache = parsed;
                    return parsed;
                }
            }
        } catch (e) {
            // Ignore parse errors
        }
    }
    return [];
};

const Projects = ({ isHome = false }) => {
    const initialProjects = getCachedProjects(false);
    const [projects, setProjects] = useState(initialProjects);
    const [isAdmin, setIsAdmin] = useState(memoryAdminCache ?? false);
    const [loading, setLoading] = useState(initialProjects.length === 0);
    const [selectedProject, setSelectedProject] = useState(null);
    const [currentImgIndex, setCurrentImgIndex] = useState(0);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [isMarqueePaused, setIsMarqueePaused] = useState(false);
    const PROJECTS_PER_PAGE = 6;
    const router = useRouter();

    // Fetch projects and admin status with Stale-While-Revalidate
    useEffect(() => {
        let isMounted = true;

        // Hydrate from sessionStorage after mount so SSR and initial client render match
        if (projects.length === 0) {
            const cached = getCachedProjects(true);
            if (cached.length > 0 && isMounted) {
                setProjects(cached);
                setLoading(false);
            }
        }

        const fetchData = async () => {
            try {
                const [projectsRes, statusRes] = await Promise.all([
                    fetch('/api/projects'),
                    fetch('/api/auth/status')
                ]);

                const projectsData = await projectsRes.json();
                if (projectsData.success && isMounted) {
                    setProjects(projectsData.data);
                    memoryProjectsCache = projectsData.data;
                    try {
                        sessionStorage.setItem('portfolio_projects_cache', JSON.stringify(projectsData.data));
                    } catch (e) {
                        // Ignore quota limit if base64 images exceed browser storage
                    }
                }

                const statusData = await statusRes.json();
                if (isMounted) {
                    setIsAdmin(statusData.authenticated);
                    memoryAdminCache = statusData.authenticated;
                }
            } catch (err) {
                console.error("Error fetching projects data:", err);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchData();

        const handleProjectsUpdate = () => {
            fetchData();
        };
        window.addEventListener('portfolio_projects_updated', handleProjectsUpdate);

        return () => {
            isMounted = false;
            window.removeEventListener('portfolio_projects_updated', handleProjectsUpdate);
        };
    }, []);

    const handleDelete = async (id, e) => {
        e.stopPropagation(); // Prevent opening the modal
        if (!confirm("Are you sure you want to delete this project?")) return;

        try {
            const res = await fetch(`/api/projects/${id}`, {
                method: 'DELETE',
            });
            const data = await res.json();
            if (data.success) {
                const updated = projects.filter(p => p._id !== id);
                setProjects(updated);
                memoryProjectsCache = updated;
                try {
                    sessionStorage.setItem('portfolio_projects_cache', JSON.stringify(updated));
                } catch (e) {}
                if (typeof window !== 'undefined') {
                    window.dispatchEvent(new Event('portfolio_projects_updated'));
                }
            } else {
                alert(data.message || "Failed to delete project");
            }
        } catch (err) {
            console.error("Error deleting project:", err);
            alert("An error occurred");
        }
    };

    const handleEditRedirect = (id, e) => {
        e.stopPropagation();
        router.push(`/admin?edit=${id}`);
    };

    // Modal navigation
    const nextImage = () => {
        if (!selectedProject) return;
        setCurrentImgIndex((prev) => (prev + 1) % selectedProject.images.length);
    };

    const prevImage = () => {
        if (!selectedProject) return;
        setCurrentImgIndex((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
    };

    // Dynamic Categories
    const categories = ['All', ...Array.from(new Set(projects.map(p => p.category || 'Other')))];
    const filteredProjects = selectedCategory === 'All'
        ? projects
        : projects.filter(p => (p.category || 'Other') === selectedCategory);

    // Pagination calculations
    const totalPages = Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE);
    const paginatedProjects = filteredProjects.slice(
        (currentPage - 1) * PROJECTS_PER_PAGE,
        currentPage * PROJECTS_PER_PAGE
    );

    // Keep currentPage within valid bounds if projects or filter changes
    useEffect(() => {
        if (totalPages > 0 && currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [totalPages, currentPage]);

    // Categorized tech stack for modal display
    const selectedTechStack = selectedProject ? (
        (selectedProject.techStack && (selectedProject.techStack.frontend?.length || selectedProject.techStack.backend?.length || selectedProject.techStack.other?.length))
            ? selectedProject.techStack
            : categorizeLegacyTechnologies(selectedProject.technologies || [])
    ) : { frontend: [], backend: [], other: [] };

    // Ensure enough items for seamless right-to-left marquee on home page
    const marqueeBase = React.useMemo(() => {
        if (!filteredProjects.length) return [];
        const repeats = Math.max(1, Math.ceil(4 / filteredProjects.length));
        return Array.from({ length: repeats }, () => filteredProjects).flat();
    }, [filteredProjects]);

    const marqueeDurationSeconds = Math.max(26, marqueeBase.length * 7);

    const renderProjectCard = (project, cardKey, isMarqueeCard = false) => {
        const allTech = (project.technologies && project.technologies.length > 0)
            ? project.technologies
            : [
                ...(project.techStack?.frontend || []),
                ...(project.techStack?.backend || []),
                ...(project.techStack?.other || []),
            ];

        return (
            <motion.div
                key={cardKey}
                layout={!isMarqueeCard}
                initial={isMarqueeCard ? false : { opacity: 0, scale: 0.95 }}
                animate={isMarqueeCard ? undefined : { opacity: 1, scale: 1 }}
                exit={isMarqueeCard ? undefined : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => {
                    setSelectedProject(project);
                    setCurrentImgIndex(0);
                }}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 shadow-md dark:shadow-xl border border-slate-200 dark:border-zinc-800/80 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:border-[#65a30d]/40 dark:hover:border-[#C4F000]/40 flex flex-col justify-between ${
                    isMarqueeCard ? 'w-[300px] sm:w-[340px] md:w-[370px] shrink-0' : ''
                }`}
            >
                <div>
                    {/* Image Container */}
                    <div className="relative aspect-video overflow-hidden bg-slate-950 dark:bg-black flex items-center justify-center">
                        <Image
                            src={project.images && project.images[0] ? (project.images[0].url || project.images[0]) : "/assets/p1.png"}
                            alt={project.title}
                            width={1000}
                            height={563}
                            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Category Badge */}
                        <div className="absolute top-3 left-3 z-20">
                            <span className="bg-white/95 dark:bg-black/80 backdrop-blur-md border border-slate-200/90 dark:border-zinc-700/80 text-[#65a30d] dark:text-[#C4F000] font-semibold text-[11px] px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1.5">
                                <FaTag className="text-[9px]" /> {project.category || 'Other'}
                            </span>
                        </div>

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-linear-to-b from-transparent via-slate-900/30 to-slate-900/80 dark:via-black/30 dark:to-black/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-4 pointer-events-none">
                            <span className="text-white dark:text-[#C4F000] font-semibold text-xs tracking-wider uppercase">View Project Details →</span>
                        </div>

                        {/* Admin Action Buttons */}
                        {isAdmin && (
                            <div className="absolute top-3 right-3 flex gap-1.5 z-20">
                                <button
                                    onClick={(e) => handleEditRedirect(project._id, e)}
                                    className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full transition-all duration-200 hover:scale-110 shadow-sm"
                                    title="Edit Project"
                                >
                                    <FaEdit className="text-xs" />
                                </button>
                                <button
                                    onClick={(e) => handleDelete(project._id, e)}
                                    className="p-2 bg-red-600 hover:bg-red-500 text-white rounded-full transition-all duration-200 hover:scale-110 shadow-sm"
                                    title="Delete Project"
                                >
                                    <FaTrash className="text-xs" />
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Content */}
                    <div className="p-5">
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight group-hover:text-[#65a30d] dark:group-hover:text-[#C4F000] transition-colors line-clamp-1">
                            {project.title}
                        </h3>
                        <p className="text-slate-600 dark:text-[#B4B4B4] text-xs sm:text-[13px] leading-relaxed mb-4 line-clamp-2">
                            {project.description}
                        </p>

                        {/* Technologies tags with small icons */}
                        {allTech && allTech.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 mb-2">
                                {allTech.slice(0, 4).map((tech, idx) => (
                                    <TechBadge key={idx} name={tech} size="xs" />
                                ))}
                                {allTech.length > 4 && (
                                    <span className="text-[10px] bg-slate-100 dark:bg-zinc-800/60 text-slate-600 dark:text-gray-400 px-2 py-0.5 rounded-full border border-slate-200 dark:border-zinc-700/50 font-medium">
                                        +{allTech.length - 4}
                                    </span>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Card Footer */}
                <div className="px-5 pb-5 pt-0">
                    <div className="pt-3 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-gray-300 group-hover:text-[#65a30d] dark:group-hover:text-[#C4F000] transition-colors">
                            Explore Details
                        </span>
                        <span className="text-sm text-slate-500 dark:text-gray-400 group-hover:text-[#65a30d] dark:group-hover:text-[#C4F000] transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </div>
                </div>
            </motion.div>
        );
    };

    return (
        <div id="projects" className="min-h-screen w-full mt-20 mx-auto bg-transparent py-16 transition-colors duration-300 overflow-hidden">
            {/* Header / Intro */}
            <div className="w-9/12 mx-auto mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h1 className="text-4xl md:text-6xl lg:text-[80px] font-extrabold text-slate-900 dark:text-[#B3B3B3] tracking-tight">
                        Projects
                    </h1>
                    <p className="text-slate-700 dark:text-[#B4B4B4] mt-10 ml-5 md:ml-10 text-[20px] max-w-2xl leading-relaxed font-light">
                        Check out my portfolio of top-notch projects that I&apos;ve delivered to both clients and the community.
                        I&apos;m more than happy to answer any questions you may have about how we can collaborate.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 self-start md:self-end">
                    {isHome && (
                        <Link
                            href="/projects"
                            className="wave-btn flex items-center gap-2 border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-200 hover:border-[#65a30d] dark:hover:border-[#C4F000] hover:text-[#65a30d] dark:hover:text-[#C4F000] font-semibold px-5 py-3 rounded-full transition-all shadow-sm whitespace-nowrap text-sm"
                        >
                            View All Projects <FaArrowRight className="text-xs" />
                        </Link>
                    )}

                    {isAdmin && (
                        <Link
                            href="/admin"
                            className="wave-btn wave-btn-solid flex items-center gap-2 bg-[#65a30d] dark:bg-[#C4F000] text-white dark:text-black font-bold px-6 py-3 rounded-full hover:bg-[#52840a] dark:hover:bg-[#b8dd00] transition-colors shadow-lg shadow-[#65a30d]/10 whitespace-nowrap"
                        >
                            <FaPlus /> Add New Project
                        </Link>
                    )}
                </div>
            </div>

            {/* Category Filter Pills */}
            {projects.length > 0 && (
                <div className="w-9/12 mx-auto mb-10 flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => { setSelectedCategory(cat); setCurrentPage(1); }}
                            className={`px-5 py-2 rounded-full font-bold transition-all text-xs sm:text-sm whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                                selectedCategory === cat
                                    ? 'text-white bg-[#65a30d] dark:text-black dark:bg-[#C4F000] shadow-lg shadow-[#65a30d]/20 scale-105'
                                    : 'text-slate-700 bg-white border border-slate-300 dark:text-gray-400 dark:bg-zinc-900 dark:border-zinc-800 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-zinc-700'
                            }`}
                        >
                            <FaTag className={`text-[10px] ${selectedCategory === cat ? 'text-white dark:text-black' : 'text-[#65a30d] dark:text-[#C4F000]'}`} />
                            {cat}
                        </button>
                    ))}
                </div>
            )}

            {/* Projects Grid */}
            <div className="w-9/12 mx-auto">
                {loading && projects.length === 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <div
                                key={i}
                                className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800/80 overflow-hidden shadow-xs animate-pulse flex flex-col justify-between"
                            >
                                <div>
                                    <div className="aspect-video bg-slate-200 dark:bg-zinc-800 w-full" />
                                    <div className="p-5 space-y-3">
                                        <div className="h-5 bg-slate-200 dark:bg-zinc-800 rounded-md w-3/4" />
                                        <div className="h-3.5 bg-slate-200 dark:bg-zinc-800 rounded-md w-full" />
                                        <div className="h-3.5 bg-slate-200 dark:bg-zinc-800 rounded-md w-4/5" />
                                        <div className="flex gap-2 pt-2">
                                            <div className="h-5 bg-slate-200 dark:bg-zinc-800 rounded-full w-14" />
                                            <div className="h-5 bg-slate-200 dark:bg-zinc-800 rounded-full w-16" />
                                            <div className="h-5 bg-slate-200 dark:bg-zinc-800 rounded-full w-12" />
                                        </div>
                                    </div>
                                </div>
                                <div className="px-5 pb-5 pt-0">
                                    <div className="pt-3 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between">
                                        <div className="h-4 bg-slate-200 dark:bg-zinc-800 rounded-md w-24" />
                                        <div className="h-4 bg-slate-200 dark:bg-zinc-800 rounded-md w-4" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : filteredProjects.length === 0 ? (
                    <div className="text-center py-20 text-slate-500 dark:text-gray-500">
                        <p className="text-xl">No projects found in this category.</p>
                    </div>
                ) : isHome ? (
                    <div className="space-y-6">
                        {/* Marquee controls bar */}
                        <div className="flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-zinc-400">
                            <span className="inline-flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${isMarqueePaused ? 'bg-amber-400' : 'bg-[#65a30d] dark:bg-[#C4F000] animate-pulse'}`} />
                                {isMarqueePaused ? 'Showcase paused' : 'Gliding right to left • Hover any project to pause'}
                            </span>
                            <button
                                type="button"
                                onClick={() => setIsMarqueePaused((prev) => !prev)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:border-[#65a30d] dark:hover:border-[#C4F000] transition-colors cursor-pointer font-semibold"
                            >
                                {isMarqueePaused ? <><FaPlay className="text-[10px]" /> Resume</> : <><FaPause className="text-[10px]" /> Pause</>}
                            </button>
                        </div>

                        {/* Smooth Right-to-Left Marquee Track */}
                        <div className="relative -mx-4 sm:-mx-8 px-4 sm:px-8 overflow-hidden marquee-mask-edges py-3">
                            <div
                                className="animate-projects-marquee flex gap-6 w-max"
                                style={{
                                    animationDuration: `${marqueeDurationSeconds}s`,
                                    animationPlayState: isMarqueePaused ? 'paused' : undefined,
                                }}
                            >
                                {/* Track Half 1 */}
                                <div className="flex gap-6 shrink-0">
                                    {marqueeBase.map((project, idx) =>
                                        renderProjectCard(project, `marquee-a-${project._id}-${idx}`, true)
                                    )}
                                </div>
                                {/* Track Half 2 (identical duplicate for seamless infinite loop) */}
                                <div className="flex gap-6 shrink-0" aria-hidden="true">
                                    {marqueeBase.map((project, idx) =>
                                        renderProjectCard(project, `marquee-b-${project._id}-${idx}`, true)
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <>
                        <motion.div
                            layout
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            <AnimatePresence mode="popLayout">
                            {paginatedProjects.map((project) => renderProjectCard(project, project._id, false))}
                            </AnimatePresence>
                        </motion.div>

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="flex justify-center items-center gap-2 mt-12 sm:mt-16">
                                <button
                                    onClick={() => {
                                        setCurrentPage(prev => Math.max(prev - 1, 1));
                                        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    disabled={currentPage === 1}
                                    className="p-3 rounded-full border border-slate-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-700 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-zinc-800/50 transition-all hover:scale-105 cursor-pointer flex items-center justify-center"
                                    aria-label="Previous Page"
                                >
                                    <FaChevronLeft className="text-xs" />
                                </button>

                                <div className="flex items-center gap-1.5">
                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                                        <button
                                            key={pageNum}
                                            onClick={() => {
                                                setCurrentPage(pageNum);
                                                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                                            }}
                                            className={`w-10 h-10 rounded-full font-bold transition-all text-sm flex items-center justify-center cursor-pointer ${
                                                currentPage === pageNum
                                                    ? 'bg-[#65a30d] text-white dark:bg-[#C4F000] dark:text-black shadow-lg shadow-[#65a30d]/20 scale-105'
                                                    : 'text-slate-700 bg-white border border-slate-300 dark:text-gray-400 dark:bg-zinc-900 dark:border-zinc-800 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-zinc-700'
                                            }`}
                                        >
                                            {pageNum}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    onClick={() => {
                                        setCurrentPage(prev => Math.min(prev + 1, totalPages));
                                        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    disabled={currentPage === totalPages}
                                    className="p-3 rounded-full border border-slate-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-700 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-zinc-800/50 transition-all hover:scale-105 cursor-pointer flex items-center justify-center"
                                    aria-label="Next Page"
                                >
                                    <FaChevronRight className="text-xs" />
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Details Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedProject(null)}
                            className="absolute inset-0 bg-slate-900/60 dark:bg-black/85 backdrop-blur-md"
                        />

                        {/* Modal Container */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 350 }}
                            className="relative w-full max-w-4xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-5 right-5 z-30 p-2 bg-slate-100 dark:bg-black/60 hover:bg-slate-200 dark:hover:bg-black text-slate-700 dark:text-white hover:text-red-500 rounded-full transition-all border border-slate-300 dark:border-zinc-800"
                            >
                                <FaTimes className="text-lg" />
                            </button>

                            {/* Scrollable Content Container */}
                            <div className="overflow-y-auto flex-1">
                                {/* Carousel Section */}
                                <div className="relative aspect-video max-h-[65vh] bg-slate-950 dark:bg-black flex items-center justify-center group/carousel overflow-hidden">
                                    <AnimatePresence mode="wait">
                                        <motion.img
                                            key={currentImgIndex}
                                            src={selectedProject.images[currentImgIndex]?.url || selectedProject.images[currentImgIndex]}
                                            alt={`${selectedProject.title} screenshot ${currentImgIndex + 1}`}
                                            initial={{ opacity: 0, x: 50 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -50 }}
                                            transition={{ duration: 0.3 }}
                                            className="w-full h-full object-contain"
                                        />
                                    </AnimatePresence>

                                    {/* Image Caption overlay */}
                                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/75 backdrop-blur-sm border border-zinc-800 text-[10px] sm:text-xs font-semibold text-gray-200 px-4 py-1.5 rounded-full z-20 shadow-md max-w-[80%] text-center truncate">
                                        {selectedProject.images[currentImgIndex]?.title || `Screenshot ${currentImgIndex + 1}`}
                                    </div>

                                    {/* Carousel navigation buttons */}
                                    {selectedProject.images.length > 1 && (
                                        <>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                                                className="absolute left-4 p-3 bg-black/60 hover:bg-black/90 text-white rounded-full transition-all border border-zinc-800 hover:scale-105"
                                            >
                                                <FaChevronLeft />
                                            </button>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                                                className="absolute right-4 p-3 bg-black/60 hover:bg-black/90 text-white rounded-full transition-all border border-zinc-800 hover:scale-105"
                                            >
                                                <FaChevronRight />
                                            </button>

                                            {/* Dot indicators */}
                                            <div className="absolute bottom-10 flex gap-1.5 z-20">
                                                {selectedProject.images.map((_, idx) => (
                                                    <button
                                                        key={idx}
                                                        onClick={(e) => { e.stopPropagation(); setCurrentImgIndex(idx); }}
                                                        className={`w-2 h-2 rounded-full transition-all ${idx === currentImgIndex ? 'bg-[#65a30d] dark:bg-[#C4F000] w-6' : 'bg-white/40'}`}
                                                    />
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>

                                {/* Body Section */}
                                <div className="p-8 md:p-10 space-y-6">
                                    <div className="flex flex-wrap justify-between items-start gap-4">
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="inline-flex items-center gap-1.5 bg-[#65a30d]/10 dark:bg-[#C4F000]/10 border border-[#65a30d]/30 dark:border-[#C4F000]/30 text-[#65a30d] dark:text-[#C4F000] font-bold text-xs px-3 py-1 rounded-full">
                                                    <FaTag className="text-[10px]" /> {selectedProject.category || 'Other'}
                                                </span>
                                            </div>
                                            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                                                {selectedProject.title}
                                            </h2>
                                            {selectedProject.link && (
                                                <a
                                                    href={selectedProject.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 text-sm text-[#65a30d] dark:text-[#C4F000] hover:underline mt-2 font-medium"
                                                >
                                                    Visit Live Website <FaExternalLinkAlt className="text-xs" />
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    {/* Categorized Tech Stack */}
                                    {((selectedTechStack.frontend && selectedTechStack.frontend.length > 0) ||
                                      (selectedTechStack.backend && selectedTechStack.backend.length > 0) ||
                                      (selectedTechStack.other && selectedTechStack.other.length > 0)) && (
                                        <div className="space-y-4 pt-2">
                                            <h4 className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full bg-[#65a30d] dark:bg-[#C4F000]"></span>
                                                Tech Stack (Frontend, Backend & Other)
                                            </h4>

                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                                {/* Frontend */}
                                                {selectedTechStack.frontend && selectedTechStack.frontend.length > 0 && (
                                                    <div className="bg-slate-100/70 dark:bg-zinc-900/60 p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 flex flex-col justify-between">
                                                        <div>
                                                            <div className="flex items-center gap-2 mb-3 text-xs font-bold text-slate-800 dark:text-zinc-200 uppercase tracking-wide">
                                                                <span className="p-1.5 rounded-lg bg-[#65a30d]/10 dark:bg-[#C4F000]/10 text-[#65a30d] dark:text-[#C4F000]">
                                                                    <FaLayerGroup className="text-xs" />
                                                                </span>
                                                                Frontend
                                                            </div>
                                                            <div className="flex flex-wrap gap-1.5">
                                                                {selectedTechStack.frontend.map((tech, idx) => (
                                                                    <TechBadge key={idx} name={tech} size="sm" />
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Backend */}
                                                {selectedTechStack.backend && selectedTechStack.backend.length > 0 && (
                                                    <div className="bg-slate-100/70 dark:bg-zinc-900/60 p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 flex flex-col justify-between">
                                                        <div>
                                                            <div className="flex items-center gap-2 mb-3 text-xs font-bold text-slate-800 dark:text-zinc-200 uppercase tracking-wide">
                                                                <span className="p-1.5 rounded-lg bg-[#65a30d]/10 dark:bg-[#C4F000]/10 text-[#65a30d] dark:text-[#C4F000]">
                                                                    <FaServer className="text-xs" />
                                                                </span>
                                                                Backend
                                                            </div>
                                                            <div className="flex flex-wrap gap-1.5">
                                                                {selectedTechStack.backend.map((tech, idx) => (
                                                                    <TechBadge key={idx} name={tech} size="sm" />
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Other & Tools */}
                                                {selectedTechStack.other && selectedTechStack.other.length > 0 && (
                                                    <div className="bg-slate-100/70 dark:bg-zinc-900/60 p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 flex flex-col justify-between">
                                                        <div>
                                                            <div className="flex items-center gap-2 mb-3 text-xs font-bold text-slate-800 dark:text-zinc-200 uppercase tracking-wide">
                                                                <span className="p-1.5 rounded-lg bg-[#65a30d]/10 dark:bg-[#C4F000]/10 text-[#65a30d] dark:text-[#C4F000]">
                                                                    <FaTools className="text-xs" />
                                                                </span>
                                                                Tools & Other
                                                            </div>
                                                            <div className="flex flex-wrap gap-1.5">
                                                                {selectedTechStack.other.map((tech, idx) => (
                                                                    <TechBadge key={idx} name={tech} size="sm" />
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Description */}
                                    <div className="border-t border-slate-200 dark:border-zinc-900 pt-6">
                                        <h4 className="text-xs font-semibold text-slate-500 dark:text-gray-500 uppercase tracking-wider mb-3">Project Overview</h4>
                                        <p className="text-slate-700 dark:text-gray-300 text-base md:text-lg leading-relaxed whitespace-pre-line">
                                            {selectedProject.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Projects;