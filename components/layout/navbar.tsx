"use client";

import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { Github, Info } from "lucide-react";
import Image from "next/image";

export function Navbar() {
  return (
    <header className="border-b sticky top-0 z-50 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-1 hover:opacity-80 transition-opacity"
          >
            <Image
              src={"/resuvy_icon.png"}
              alt="resuvy-logo"
              width={48}
              height={48}
              className="h-auto w-12 object-contain"
            />
            <div>
              <h1 className="text-2xl font-bold inline-block bg-clip-text text-transparent bg-gradient-to-r from-[#297CBB] to-[#36C79A]">
                Resuvy
              </h1>
              <p className="text-xs text-text-secondary -mt-1">
                Professional Resume Builder
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-3">
            <Button asChild variant={"ghost"} size={"sm"}>
              <Link href="/about" className="flex items-center gap-2">
                <Info className="w-4 h-4" />
                <span className="hidden sm:inline">About</span>
              </Link>
            </Button>
            <Button asChild variant={"ghost"} size={"sm"}>
              <a
                href="https://github.com/Sathish0225"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Github className="w-4 h-4" />
                <span className="hidden sm:inline">GitHub</span>
              </a>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
