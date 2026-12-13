import React from 'react';

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  avatar: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ProjectImage {
  id: string;
  url: string | Record<string, any>;
  title: string;
  isGenerated?: boolean;
}

export interface BlogSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
  image?: { src: string; alt: string; caption?: string };
}

export interface BlogSource {
  label: string;
  url: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  image: string | Record<string, any>;
  excerpt: string;
  date?: string;
  updated?: string;
  story: string[];
  sections?: BlogSection[];
  tips: { title: string; description: string }[];
  qa: { question: string; answer: string }[];
  sources?: BlogSource[];
  related?: string[];
}

export enum NavigationLinks {
  HOME = '/',
  SERVICES = '/leistungen',
  PROJECTS = '/projekte',
  GALLERY = '/galerie',
  BLOG = '/blog',
  ABOUT = '/ueber-uns',
  CONTACT = '/kontakt',
  LOCATIONS = '/standorte',
}
