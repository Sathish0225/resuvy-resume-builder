"use client";

import { Copyright, Heart } from "lucide-react";
import React from "react";

export function Footer() {
  return (
    <footer className="border-t h-10 flex justify-between text-sm px-6 text-gray-600 bg-gray-50">
      <div className="flex items-center text-sm text-muted-foreground">
        <Copyright className="mr-1 h-3.5 w-3.5" />
        <span>
          {new Date().getFullYear()} Sathishkumar Ranganathan. All rights
          reserved.
        </span>
      </div>
      <div className="flex justify-center items-center text-sm text-gray-500">
        <span>Made with</span>
        <Heart className="w-4 h-4 mx-2 fill-red-500 text-red-500" />
        <span>using Next.js & Tailwind CSS</span>
      </div>
    </footer>
  );
}
