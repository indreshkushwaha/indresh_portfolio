"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import data from "@/data/indresh.json";

export const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
        <div className="mb-20 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-card-bg border border-card-border text-brand-primary text-sm font-mono mb-4">
            TESTIMONIALS
          </span>
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Client <span className="gradient-text">Feedback</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {data.testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="relative rounded-2xl glass-card p-8 border border-card-border hover:border-brand-primary/50 transition-all overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <Quote className="w-10 h-10 text-brand-primary/30 mb-4" />
              <p className="text-foreground/80 mb-6 leading-relaxed text-lg italic relative z-10">
                "{testimonial.content}"
              </p>
              <div className="relative z-10 pt-4 border-t border-card-border">
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-foreground/50">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
