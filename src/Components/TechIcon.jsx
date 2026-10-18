"use client";

import React from 'react';
import { getTechDetails } from '@/lib/techStackRegistry';

const SIZE_MAP = {
  xs: 'w-3 h-3 text-[12px]',
  sm: 'w-4 h-4 text-[14px]',
  md: 'w-5 h-5 text-[18px]',
  lg: 'w-6 h-6 text-[24px]',
  xl: 'w-8 h-8 text-[32px]',
};

export default function TechIcon({
  name,
  size = 'sm',
  className = '',
  useBrandColor = true,
  overrideColor = null,
}) {
  const tech = getTechDetails(name);
  const IconComponent = tech.icon;

  const sizeClass = SIZE_MAP[size] || SIZE_MAP.sm;
  const colorStyle = overrideColor
    ? { color: overrideColor }
    : useBrandColor
    ? { color: tech.color }
    : {};

  if (!IconComponent) return null;

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 ${sizeClass} ${className}`}
      style={colorStyle}
      title={tech.canonicalName || tech.name}
      aria-label={tech.canonicalName || tech.name}
    >
      <IconComponent className="w-full h-full" />
    </span>
  );
}
