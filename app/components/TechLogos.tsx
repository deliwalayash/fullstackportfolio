"use client";

import React from "react";

export function TechIcon({ name, className = "w-6 h-6" }: { name: string; className?: string }) {
  switch (name) {
    case "React.js":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="12" rx="10" ry="4.5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(0 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
        </svg>
      );

    case "Next.js 15/16":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.53 14.71-4.71-6.13v6.13H10.5V9.29h1.34l4.69 6.1v-6.1h1.32v7.42h-1.32zM8.5 9.29v7.42H7.18V9.29H8.5z" />
        </svg>
      );

    case "TypeScript":
      return (
        <svg className={className} viewBox="0 0 24 24">
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path d="M12.8 17.5v-1.6h2.2v-6.7h-2.2V7.6h6.3v1.6h-2.2v6.7h2.2v1.6h-6.3zm-7.6-3.8c.6.6 1.4.9 2.3.9 1 0 1.6-.4 1.6-1.1 0-.7-.5-1-1.6-1.4l-.8-.3c-1.6-.6-2.4-1.5-2.4-2.8 0-1.8 1.4-3.1 3.7-3.1 1.4 0 2.5.4 3.3 1.2l-1.1 1.4c-.6-.6-1.4-.9-2.2-.9-.9 0-1.5.4-1.5 1 0 .6.4.9 1.4 1.3l.8.3c1.8.7 2.6 1.6 2.6 2.9 0 1.9-1.5 3.2-3.9 3.2-1.6 0-2.9-.5-3.8-1.5l1.4-1.2z" fill="#FFFFFF" />
        </svg>
      );

    case "JavaScript (ES6+)":
      return (
        <svg className={className} viewBox="0 0 24 24">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path d="M12.8 17.5c.7.4 1.5.7 2.4.7 1.3 0 2.1-.6 2.1-1.6 0-1-.6-1.4-2.1-2l-1-.4c-2.1-.8-3.1-2-3.1-3.7 0-2.4 1.9-4.1 4.9-4.1 1.9 0 3.2.5 4.2 1.4l-1.5 1.8c-.8-.7-1.7-1.1-2.7-1.1-1.2 0-1.9.6-1.9 1.4 0 .9.6 1.3 2 1.8l1 .4c2.4.9 3.3 2 3.3 3.9 0 2.6-2.1 4.2-5.3 4.2-2.1 0-3.7-.6-4.7-1.6l1.5-1.9zm-7.6.2V6.6h2.8v8c0 1.8 1 2.5 2.2 2.5.7 0 1.4-.2 1.9-.6l.7 2.2c-.8.6-2 1-3.2 1-2.8 0-4.4-1.6-4.4-4.5z" fill="#000000" />
        </svg>
      );

    case "Tailwind CSS v4":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#06B6D4">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
        </svg>
      );

    case "HTML5 & SCSS":
      return (
        <svg className={className} viewBox="0 0 24 24">
          <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.625h10.45l.232-2.625H5.451l.696 7.875h8.564l-.348 3.844-2.38.656-2.38-.656-.153-1.781H6.818l.307 3.563 4.845 1.344 4.845-1.344.667-7.25H8.531z" fill="#E34F26" />
        </svg>
      );

    case "CSS Grid & Flexbox":
      return (
        <svg className={className} viewBox="0 0 24 24">
          <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm16.94 6.75H5.856l.23 2.625h11.118l-.946 10.406-4.258 1.18-4.258-1.18-.276-3.094h2.625l.138 1.56 1.77.485 1.77-.485.414-4.5H5.625l-.707-7.875h13.75l-.228 2.878z" fill="#1572B6" />
        </svg>
      );

    case "Responsive & a11y":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="12" height="14" rx="2" />
          <rect x="15" y="8" width="7" height="13" rx="1.5" />
          <path d="M7 14h2" />
          <path d="M18 18h1" />
        </svg>
      );

    case "Node.js":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#5FA04E">
          <path d="M12 2L2 7.77v11.54L12 25l10-5.69V7.77L12 2zm-1.07 16.71c-2.82 0-4.48-1.35-4.48-3.48 0-2.11 1.48-3.15 4.35-3.52l1.2-.16v-.66c0-.98-.59-1.48-1.74-1.48-1.12 0-1.85.46-2.11 1.25l-1.78-.77c.57-1.64 2.11-2.44 3.96-2.44 2.37 0 3.65 1.18 3.65 3.12v5.6h-1.68v-1.12c-.52.79-1.39 1.66-2.37 1.66zm1.2-5.11l-.9.13c-1.73.24-2.46.77-2.46 1.83 0 1.05.8 1.69 2.1 1.69 1.34 0 2.26-.82 2.26-2.07v-1.58z" />
        </svg>
      );

    case "Express.js":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-2.4 17.4l-4.2-4.2 1.7-1.7 2.5 2.5 6.5-6.5 1.7 1.7-8.2 8.2z" />
        </svg>
      );

    case "REST API Design":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="8" rx="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
          <line x1="10" y1="6" x2="18" y2="6" />
          <line x1="10" y1="18" x2="18" y2="18" />
        </svg>
      );

    case "JWT & bcrypt":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#FB015B">
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 6c1.4 0 2.5 1.1 2.5 2.5 0 .9-.5 1.7-1.2 2.1V15h-2.6v-3.4c-.7-.4-1.2-1.2-1.2-2.1C9.5 8.1 10.6 7 12 7z" />
        </svg>
      );

    case "MVC Architecture":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );

    case "Middleware & Auth":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M12 8v4" />
          <path d="M12 16h.01" />
        </svg>
      );

    case "WebSockets (Socket.io)":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      );

    case "MongoDB & Mongoose":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#47A248">
          <path d="M12 0c-.3 0-.6.1-.8.4L2.8 11.2c-.4.5-.4 1.2 0 1.7l8.4 10.7c.4.5 1.1.5 1.6 0l8.4-10.7c.4-.5.4-1.2 0-1.7L12.8.4c-.2-.3-.5-.4-.8-.4zm0 3.2l6.8 8.8L12 20.8V3.2z" />
        </svg>
      );

    case "PostgreSQL & MySQL":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#4169E1">
          <path d="M12 2C6.48 2 2 4.02 2 6.5s4.48 4.5 10 4.5 10-2.02 10-4.5S17.52 2 12 2zm0 6.5c-4.42 0-8-1.34-8-2.5s3.58-2.5 8-2.5 8 1.34 8 2.5-3.58 2.5-8 2.5zM2 9.5v5c0 2.48 4.48 4.5 10 4.5s10-2.02 10-4.5v-5c-2.12 1.57-5.84 2.5-10 2.5s-7.88-.93-10-2.5zm0 7v5c0 2.48 4.48 4.5 10 4.5s10-2.02 10-4.5v-5c-2.12 1.57-5.84 2.5-10 2.5s-7.88-.93-10-2.5z" />
        </svg>
      );

    case "Redux Toolkit":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#764ABC">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.5 14e-1c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zM7.5 11.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zM12 18.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
        </svg>
      );

    case "React Query (TanStack)":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#FF4154">
          <circle cx="12" cy="12" r="10" stroke="#FF4154" strokeWidth="2" fill="none" />
          <path d="M12 6v6l4 2" stroke="#FF4154" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "Context API & Hooks":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2">
          <circle cx="6" cy="6" r="3" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="12" cy="18" r="3" />
          <line x1="8.5" y1="7.5" x2="15.5" y2="7.5" />
          <line x1="7.5" y1="8.5" x2="10.5" y2="15.5" />
          <line x1="16.5" y1="8.5" x2="13.5" y2="15.5" />
        </svg>
      );

    case "Redis":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#DC382D">
          <path d="M21.5 6.5l-9.5-5-9.5 5 9.5 5 9.5-5zm-19 3v8l9.5 5v-8l-9.5-5zm19 0l-9.5 5v8l9.5-5v-8z" />
        </svg>
      );

    case "Jest":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#C21325">
          <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.8l7.5 3.75v7.5L12 19.8 4.5 16.05v-7.5L12 4.8z" />
        </svg>
      );

    case "React Testing Library":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#E33332">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 12l2 2 4-4" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "Vite":
      return (
        <svg className={className} viewBox="0 0 24 24">
          <path d="M22.5 3.5L12 22 1.5 3.5l10.5 2z" fill="#646CFF" />
          <path d="M16 4l-4 8 2.5.5L11 17l6-8-2.5-.5z" fill="#FFD43B" />
        </svg>
      );

    case "Webpack & Babel":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#8DD6F9">
          <path d="M12 2L2.5 7.5v9L12 22l9.5-5.5v-9L12 2zm-1 3.2l6.5 3.8-6.5 3.8-6.5-3.8 6.5-3.8zm-7.5 5.5l6.5 3.7v7.3l-6.5-3.7v-7.3zm15 7.3l-6.5 3.7v-7.3l6.5-3.7v7.3z" />
        </svg>
      );

    case "npm / pnpm / yarn":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#CB3837">
          <path d="M0 7.5v9h24v-9H0zm19.5 6h-3v-3h-3v3h-6v-3h-3v3h-1.5v-4.5h16.5v4.5z" />
        </svg>
      );

    case "Git & GitHub":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#F05032">
          <path d="M21.6 10.7l-8.3-8.3c-.6-.6-1.5-.6-2.1 0L9.1 4.5l2.7 2.7c.6-.2 1.3 0 1.8.5.5.5.7 1.2.5 1.8l2.6 2.6c.6-.2 1.3 0 1.8.5.8.8.8 2.1 0 2.8-.8.8-2.1.8-2.8 0-.6-.6-.7-1.4-.4-2.1l-2.4-2.4v5.3c.2.1.4.3.5.5.8.8.8 2.1 0 2.8-.8.8-2.1.8-2.8 0-.8-.8-.8-2.1 0-2.8.3-.3.6-.5.9-.6v-5.4c-.3-.1-.6-.3-.9-.6-.6-.6-.7-1.4-.4-2.1L7.5 6.1 2.4 11.2c-.6.6-.6 1.5 0 2.1l8.3 8.3c.6.6 1.5.6 2.1 0l8.8-8.8c.6-.6.6-1.5 0-2.1z" />
        </svg>
      );

    case "Vercel & Render":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#FFFFFF">
          <path d="M12 1L24 22H0L12 1z" />
        </svg>
      );

    case "Docker":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#2496ED">
          <path d="M13 8.5h2.5V11H13V8.5zm-3.5 0h2.5V11H9.5V8.5zm-3.5 0h2.5V11H6V8.5zm7-3.5h2.5V7.5H13V5zm-3.5 0h2.5V7.5H9.5V5zm-3.5 0h2.5V7.5H6V5zm10.5 7h2.5v2.5H16.5V12zm-3.5 0h2.5v2.5H13V12zm-3.5 0h2.5v2.5H9.5V12zm-3.5 0h2.5v2.5H6V12zm-3.5 0h2.5v2.5H2.5V12zM.5 15.5c.8 3.5 4.1 6 8 6 5.5 0 10-3.5 11.5-8.5.5.1 1.2.2 1.8.2 1.2 0 2.3-.4 3.2-1.1-.3 1.8-1.5 3.3-3.2 4.1-1.7 4.9-6.4 8.3-11.8 8.3-5.2 0-9.7-3.1-11.5-7.7-.3-.4-.5-.8-.7-1.3z" />
        </svg>
      );

    case "GitHub Actions":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#2088FF">
          <circle cx="12" cy="12" r="10" stroke="#2088FF" strokeWidth="2" fill="none" />
          <polygon points="10 8 16 12 10 16 10 8" fill="#2088FF" />
        </svg>
      );

    case "Sanity.io CMS":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#F03E2F">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5h-2v-2h2v2zm0-4h-2V7.5h2V12.5z" />
        </svg>
      );

    case "Contentstack CMS":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#E4316F">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="#E4316F" strokeWidth="2" />
          <path d="M7 8h10M7 12h10M7 16h6" stroke="#E4316F" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "Postman API":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#FF6C37">
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.7 6.8l-3.2 7.2-2.1-3.2-3.4 1.2 4.2-7.8 2.3 3.4 2.2-.8z" />
        </svg>
      );

    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      );
  }
}
