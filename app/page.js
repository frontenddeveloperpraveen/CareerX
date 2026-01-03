"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Sparkles,
  Trophy,
  Target,
  CheckCircle2,
} from "lucide-react";
import HeroSection from "@/components/hero";
import { features } from "@/data/features";
import { testimonial } from "@/data/testimonial";
import { faqs } from "@/data/faqs";
import { howItWorks } from "@/data/howItWorks";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function LandingPage() {
  return (
    <main className="relative overflow-hidden">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.15),transparent_40%)]" />

      {/* Hero (UNCHANGED) */}
      <HeroSection />

      {/* Features (UNCHANGED) */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background relative">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-12">
            Powerful Features for Your Career Growth
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group border border-border/60 hover:border-primary transition-all duration-300 hover:shadow-xl"
              >
                <CardContent className="pt-6 text-center flex flex-col items-center gap-3">
                  <div className="scale-100 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee Strip */}
      <section className="relative overflow-hidden bg-background border-y">
        <div className="flex gap-12 whitespace-nowrap animate-marquee py-6 text-lg font-semibold">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="flex gap-12">
              <span className="flex items-center gap-2 text-primary">
                <Sparkles className="w-5 h-5" /> AI Career Coach
              </span>
              <span className="flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" /> Interview Ready
              </span>
              <span className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-primary" /> Get Hired Faster
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" /> Skill Gap
                Analysis
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Impact Stats (Redesigned) */}
      <section className="relative py-24 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center max-w-5xl mx-auto">
            {["50+", "1000+", "95%", "24/7"].map((value, i) => (
              <div
                key={i}
                className="rounded-2xl bg-background/60 backdrop-blur border p-8 shadow-sm"
              >
                <p className="text-4xl font-bold text-primary">{value}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {
                    [
                      "Industries Covered",
                      "Interview Questions",
                      "Success Rate",
                      "AI Support",
                    ][i]
                  }
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works (Timeline Style) */}
      <section className="py-4 pb-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">How It Works</h2>
            <p className="mt-3 text-muted-foreground">
              A simple, guided path to career success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 max-w-6xl mx-auto">
            {howItWorks.map((item, index) => (
              <div
                key={index}
                className="relative flex flex-col items-center text-center"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (Glass Cards) */}
      {/* <section className="py-24 bg-muted/40">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Loved by Professionals Worldwide
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonial.map((t, i) => (
              <Card
                key={i}
                className="bg-background/70 backdrop-blur border shadow-lg"
              >
                <CardContent className="p-6 flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <Image
                      src={t.image}
                      alt={t.author}
                      width={48}
                      height={48}
                      className="rounded-full border"
                    />
                    <div>
                      <p className="font-semibold">{t.author}</p>
                      <p className="text-xs text-muted-foreground">
                        {t.role} · {t.company}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground italic">
                    “{t.quote}”
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section> */}

      {/* FAQ */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">FAQs</h2>
            <p className="mt-2 text-muted-foreground">
              Everything you need to know
            </p>
          </div>

          <Accordion type="single" collapsible>
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      {/* <section className="relative py-28 bg-gradient-to-r from-primary to-indigo-600 text-primary-foreground">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Your Career. Upgraded.
          </h2>
          <p className="text-lg opacity-90 mb-10">
            Get clarity, confidence, and results with AI-powered career
            guidance.
          </p>
          <Link href="/dashboard">
            <Button size="lg" variant="secondary" className="gap-2">
              Get Started Now <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section> */}
    </main>
  );
}
