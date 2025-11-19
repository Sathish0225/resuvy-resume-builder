"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowLeft,
  Code,
  Coffee,
  Github,
  Globe,
  Heart,
  Linkedin,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function AboutPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <div className="container mx-auto px-4 py-12 overflow-y-auto no-scrollbar">
        <div className="max-w-4xl mx-auto">
          {/* Back button */}
          <Button
            variant={"ghost"}
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 mb-8 text-primary hover:text-primary/80 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>

          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold inline-block bg-clip-text text-transparent bg-gradient-to-r from-[#297CBB] to-[#36C79A] mb-1">
              About the Developer
            </h1>
            <p className="text-lg text-gray-500">
              Get to know the creator behind Resume Maker
            </p>
          </div>

          {/* Main Card */}
          <Card className="mb-8 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-[#297CBB] to-[#36C79A] flex items-center justify-center">
                <Code className="w-16 h-16 text-white" />
              </div>
              <CardTitle className="text-3xl font-bold">
                Sathishkumar Ranganathan
              </CardTitle>
              <p className="text-gray-500">Full Stack Developer</p>
            </CardHeader>

            <CardContent className="space-y-8">
              {/* Bio */}
              <div className="text-center">
                <p className="text-lg text-gray-600 leading-relaxed">
                  I’m a passionate full stack developer who loves building
                  elegant, efficient, and user-friendly applications. Resume
                  Builder was created to simplify the resume-building process
                  and help job seekers showcase their skills with confidence.
                </p>
              </div>

              {/* Skills */}
              <div className="grid md:grid-cols-3 gap-8 mt-8">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-50 flex items-center justify-center">
                    <Code className="w-8 h-8 text-blue-500" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">
                    Frontend Development
                  </h3>
                  <p className="text-sm text-gray-500">
                    React, TypeScript, Tailwind CSS
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-50 flex items-center justify-center">
                    <Coffee className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">
                    Backend Development
                  </h3>
                  <p className="text-sm text-gray-500">
                    Node.js, Express, Python, Databases
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-purple-50 flex items-center justify-center">
                    <Heart className="w-8 h-8 text-purple-500" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">UI/UX Design</h3>
                  <p className="text-sm text-gray-500">
                    User-centered design, wireframing, prototyping
                  </p>
                </div>
              </div>

              {/* Connect section */}
              <div className="border-t border-gray-200 pt-8">
                <h3 className="text-xl font-semibold text-center mb-6">
                  Connect with Me
                </h3>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button
                    asChild
                    variant="outline"
                    className="flex items-center gap-2 hover:scale-105 transition-transform"
                  >
                    <a
                      href="https://www.linkedin.com/in/sathishkumar-ranganathan-a96626105/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="w-5 h-5" />
                      LinkedIn
                    </a>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="flex items-center gap-2 hover:scale-105 transition-transform"
                  >
                    <a
                      href="https://github.com/Sathish0225"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-5 h-5" />
                      GitHub
                    </a>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="flex items-center gap-2 hover:scale-105 transition-transform"
                  >
                    <a
                      href="https://skportfolio.dev"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Globe className="w-5 h-5" />
                      Portfolio
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Project Info */}
          <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="pt-8 text-center">
              <h3 className="text-2xl font-semibold mb-4">
                About Resume Builder
              </h3>
              <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
                Resume Builder is a modern, open-source web application built
                with
                <strong> Next.js, TypeScript, and Tailwind CSS</strong>. It
                allows users to design visually appealing, ATS-friendly resumes
                with live previews, customizable templates, and quick PDF
                downloads — all without needing design skills.
              </p>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex justify-center items-center text-sm text-gray-500">
                  <span>Made with</span>
                  <Heart className="w-4 h-4 mx-2 fill-red-500 text-red-500" />
                  <span>using Next.js & Tailwind CSS</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
