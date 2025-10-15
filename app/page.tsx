"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copyright, Download, Heart, Palette, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <main className="flex-1 overflow-y-auto no-scrollbar">
        <div className="container mx-auto px-4 py-8">
          {/* Hero Section */}
          <div className="text-center my-13">
            <div className="flex justify-center">
              <Image
                src={"/resuvy_icon.png"}
                alt="resuvy-logo"
                width={100}
                height={100}
                className="h-auto w-20 object-contain"
              />
            </div>
            <h1 className="text-5xl font-bold inline-block bg-clip-text text-transparent bg-gradient-to-r from-[#297CBB] to-[#36C79A] mb-1">
              Resuvy
            </h1>
            <p className="text-lg mb-6">Professional Resume Builder</p>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Create a modern, professional resume in minutes. Customize
              templates, highlight your skills, and get a polished PDF ready to
              impress employers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="hover:scale-105 transition-transform"
              >
                <Link href="/resume-builder">Start Creating Resume</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="hover:scale-105 transition-transform"
              >
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                  <Palette className="w-6 h-6 text-blue-500" />
                </div>
                <CardTitle>Professional Templates</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Select from a variety of modern, clean templates suitable for
                  all industries and career levels.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-green-500" />
                </div>
                <CardTitle>ATS Optimized</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Templates are designed to be fully compatible with Applicant
                  Tracking Systems to improve your chances of being noticed.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center mb-4">
                  <Download className="w-6 h-6 text-purple-500" />
                </div>
                <CardTitle>Instant PDF Export</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Download your resume as a well-formatted PDF with one click,
                  ready to submit to any job application.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <footer className="h-12 flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-2 text-sm px-6 text-gray-600 bg-gray-50 border-t">
        <div className="flex items-center text-sm text-muted-foreground">
          <Copyright className="mr-1 h-3.5 w-3.5" />
          <span>
            {new Date().getFullYear()} Sathishkumar Ranganathan. All rights
            reserved.
          </span>
        </div>
        <div className="flex justify-center items-center text-sm text-gray-500">
          <span>Made with</span>
          <Heart className="w-4 h-4 mx-2 fill-primary text-primary" />
          <span>using Next.js & Tailwind CSS</span>
        </div>
      </footer>
    </div>
  );
}
