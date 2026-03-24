"use client"; // If using Next.js

import React from "react";
import { Button } from "@/components/ui/button"; // ShadCN button (optional)

export default function HeroSection() {
  return (
    <section className="bg-linear-to-r from-green-300 to-indigo-600 text-white py-20">
      <div className="container mx-auto px-4 flex flex-col-reverse md:flex-row items-center justify-between">
        
        {/* Text Content */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Streamline Your Customer Management
          </h1>
          <p className="text-lg md:text-xl mb-8">
            All-in-one CRM to track leads, manage clients, and boost your business efficiency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button variant="default" className="px-6 py-3">
              Get Started
            </Button>
            <Button variant="outline" className="px-6 py-3 text-white border-white hover:bg-white hover:text-blue-600">
              Book a Demo
            </Button>
          </div>
        </div>

        {/* Illustration / Image */}
        <div className="w-full md:w-1/2 mb-10 md:mb-0 flex justify-center">
          <img
            src="/crm-dashboard.png" // Replace with your CRM dashboard screenshot
            alt="CRM Dashboard"
            className="w-full max-w-lg rounded-lg shadow-lg"
          />
        </div>

      </div>
    </section>
  );
}