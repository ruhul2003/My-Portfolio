"use client";

import React from 'react';
import TechIcon from './TechIcon';
import { getTechDetails } from '@/lib/techStackRegistry';
import { FaTimes, FaCheck } from 'react-icons/fa';

export default function TechBadge({
  name,
  variant = 'badge', // 'badge' | 'icon-only' | 'chip'
  size = 'sm', // 'xs' | 'sm' | 'md'
  selected = false,
  onClick = null,
  onRemove = null,
  className = '',
}) {
  const tech = getTechDetails(name);

  // Size styling variants
  const sizeClasses = {
    xs: 'text-[10px] px-2 py-0.5 gap-1',
    sm: 'text-xs px-2.5 py-1 gap-1.5',
    md: 'text-sm px-3.5 py-1.5 gap-2',
  };

  const iconSizes = {
    xs: 'xs',
    sm: 'sm',
    md: 'md',
  };

  // Icon-only variant (great for compact cards)
  if (variant === 'icon-only') {
    return (
      <div
        onClick={onClick}
        className={`group relative inline-flex items-center justify-center p-1.5 rounded-lg bg-slate-100/90 dark:bg-zinc-800/90 hover:bg-slate-200 dark:hover:bg-zinc-700/90 border border-slate-200/90 dark:border-zinc-700/60 shadow-xs transition-all duration-200 hover:scale-110 ${onClick ? 'cursor-pointer' : ''} ${className}`}
        title={tech.canonicalName || tech.name}
      >
        <TechIcon name={tech.name} size={iconSizes[size] || 'sm'} />
        
        {/* Tooltip */}
        <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 dark:bg-zinc-950 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 shadow-md border border-slate-700/50 dark:border-zinc-800 z-30">
          {tech.canonicalName || tech.name}
        </span>
      </div>
    );
  }

  // Chip toggle variant (used in admin or filter)
  if (variant === 'chip') {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex items-center rounded-xl font-medium transition-all duration-200 cursor-pointer ${sizeClasses[size] || sizeClasses.sm} ${
          selected
            ? 'bg-[#65a30d]/15 text-[#4d7c0f] border-2 border-[#65a30d] dark:bg-[#C4F000]/15 dark:text-[#C4F000] dark:border-[#C4F000] shadow-xs scale-102 font-semibold'
            : 'bg-zinc-900 hover:bg-zinc-850 text-gray-300 border border-zinc-800 hover:border-zinc-700 hover:text-white'
        } ${className}`}
      >
        <TechIcon name={tech.name} size={iconSizes[size] || 'sm'} />
        <span className="truncate">{tech.canonicalName || tech.name}</span>
        {selected ? (
          <FaCheck className="text-[10px] ml-0.5 text-[#65a30d] dark:text-[#C4F000]" />
        ) : null}
      </button>
    );
  }

  // Default Badge variant (icon + text badge)
  return (
    <span
      onClick={onClick}
      style={{ '--tech-color': tech.color || '#65a30d' }}
      className={`group inline-flex items-center rounded-full font-medium transition-all duration-300 bg-white/80 dark:bg-zinc-850/90 text-slate-800 dark:text-zinc-200 border border-slate-200 dark:border-zinc-800 hover:border-[var(--tech-color)]/60 dark:hover:border-[var(--tech-color)]/60 hover:shadow-xs hover:-translate-y-0.5 backdrop-blur-xs ${sizeClasses[size] || sizeClasses.sm} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <TechIcon name={tech.name} size={iconSizes[size] || 'sm'} />
      <span className="truncate">{tech.canonicalName || tech.name}</span>
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="ml-1 text-gray-400 hover:text-red-500 transition-colors p-0.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10"
          title="Remove"
          aria-label="Remove"
        >
          <FaTimes className="text-[10px]" />
        </button>
      )}
    </span>
  );
}
