"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const avatars = [
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/45.jpg",
  "https://randomuser.me/api/portraits/women/68.jpg",
  "https://randomuser.me/api/portraits/men/12.jpg",
];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden pt-32 pb-20">
      {/* Background blur */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-purple-500/20 blur-3xl" />
      </div>

      <div className="container mx-auto px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* LEFT CONTENT */}
          <div className="space-y-8">
            <h1 className="text-5xl font-bold leading-tight md:text-6xl xl:text-7xl">
              Your AI Career Coach for{" "}
              <span className="bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">
                Professional Success
              </span>
            </h1>

            <p className="max-w-xl text-lg text-muted-foreground">
              Get personalized career guidance, interview prep, resume feedback,
              and AI-powered tools trusted by thousands of professionals.
            </p>

            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="px-8">
                  Get Started
                </Button>
              </Link>

              <Link href="mailto:thanusree944@gmail.com">
                <Button size="lg" variant="outline" className="px-8">
                  Contact Us
                </Button>
              </Link>
            </div>

            {/* TRUSTED BY */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-3">
                {avatars.map((src, i) => (
                  <Image
                    key={i}
                    src={src}
                    alt="User avatar"
                    width={40}
                    height={40}
                    className="rounded-full border-2 border-background"
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                Trusted by{" "}
                <span className="font-semibold text-foreground">10,000+</span>{" "}
                professionals worldwide
              </p>
            </div>
          </div>

          {/* RIGHT ILLUSTRATION */}
          <div className="relative flex justify-center">
            <Image
              src="/pic2.png"
              alt="AI Career Illustration"
              width={520}
              height={520}
              className="
      animate-float
      [mask-image:radial-gradient(circle,rgba(0,0,0,1)_65%,rgba(0,0,0,0)_100%)]
      [-webkit-mask-image:radial-gradient(circle,rgba(0,0,0,1)_65%,rgba(0,0,0,0)_100%)]
    "
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
