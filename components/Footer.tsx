"use client";

import { NavItem } from "./NavItem";

export default function Footer() {
  return (
    <footer className="mt-auto w-full py-2 border-t border-[var(--divider-color)] border-x bg-[var(--background-color-default)]">
      <div className="min-w-full mx-auto  px-4 md:px-4" >
        <div className="flex flex-row justify-between items-center">
          <p className="label-3 pl-2.5 text-[var(--text-color-secondary)]">
            © 2026 Daffa Putra Pratama
          </p>
          <div className="flex items-center gap-0.5">
            <NavItem
              href="https://www.linkedin.com/in/daffa-putra-p-7976b2283/?isSelfProfile=false"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </NavItem>

          </div>
        </div>
      </div>
    </footer>
  );
}
