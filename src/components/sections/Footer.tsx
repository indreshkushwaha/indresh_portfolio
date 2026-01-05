"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import data from "@/data/indresh.json";

export const Footer = () => {
  return (
    <footer className="py-20 bg-background border-t border-card-border relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-10" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-12 mb-12 max-w-6xl mx-auto">
          <div>
            <h3 className="text-2xl font-bold mb-4 gradient-text">
              {data.profile.name}
            </h3>
            <p className="text-foreground/60 mb-6 leading-relaxed">
              {data.profile.headline}
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-3 text-foreground/60">
              <li>
                <a href="#projects" className="hover:text-brand-primary transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-brand-primary transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-brand-primary transition-colors">
                  Testimonials
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-card-border text-center text-foreground/40 text-sm">
          © {new Date().getFullYear()} {data.profile.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
