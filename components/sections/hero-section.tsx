"use client"

import { motion } from "framer-motion"
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#faf5d1]/10 via-background to-background overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#d0ba94]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#faf5d1]/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Professional Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            {/* Professional Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-[#d0ba94]/10 text-[#d0ba94] px-4 py-2 rounded-full text-sm font-medium"
            >
              <div className="w-2 h-2 bg-[#d0ba94] rounded-full animate-pulse"></div>
              Available for Engineering Leadership Roles
            </motion.div>

            {/* Name and Title */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight"
              >
                Krishnpal Singh
                <span className="block text-[#d0ba94]">Chouhan</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-xl md:text-2xl text-[#d0ba94]/80 font-medium"
              >
                Engineering Manager – Full Stack | AI System Design Expert
              </motion.p>
            </div>

            {/* Professional Summary */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-lg text-muted-foreground leading-relaxed max-w-2xl"
            >
              Technical leader with <strong className="text-foreground">13+ years of experience</strong> building 
              and scaling backend and frontend systems. Expert in <strong className="text-primary">AI-driven development</strong>, 
              driving <strong className="text-foreground">5–10× productivity improvements</strong> through automation, 
              smart tooling, and abstraction.
            </motion.p>

            {/* Key Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4"
            >
              <div className="text-center p-4 bg-[#faf5d1]/5 rounded-lg border border-[#d0ba94]/20">
                <div className="text-2xl font-bold text-[#d0ba94]">13+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center p-4 bg-[#faf5d1]/5 rounded-lg border border-[#d0ba94]/20">
                <div className="text-2xl font-bold text-[#d0ba94]">10+</div>
                <div className="text-sm text-muted-foreground">Engineers Managed</div>
              </div>
              <div className="text-center p-4 bg-[#faf5d1]/5 rounded-lg border border-[#d0ba94]/20">
                <div className="text-2xl font-bold text-[#d0ba94]">5-10×</div>
                <div className="text-sm text-muted-foreground">Productivity Boost</div>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-wrap gap-4 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Pune, India
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                krishnpalchouhan@gmail.com
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +91 8818818886
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#d0ba94] text-[#fff] hover:bg-[#d0ba94]/90 px-6 py-3 rounded-full font-medium transition-all duration-300 group"
              >
                Let&apos;s Connect
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <button className="inline-flex items-center gap-2 border border-border hover:bg-muted px-6 py-3 rounded-full font-medium transition-all duration-300">
                <Download className="w-4 h-4" />
                Download Resume
              </button>
              
              <div className="flex gap-3">
                <Link
                  href="https://github.com/krishnpalchouhan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-border hover:bg-muted rounded-full transition-colors"
                >
                  <Github className="w-5 h-5" />
                </Link>
                <Link
                  href="https://linkedin.com/in/krishnpalsinghchouhan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-border hover:bg-muted rounded-full transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Professional Image/Visualization */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            {/* Professional Photo */}
            <div className="relative w-full max-w-md mx-auto">
              <div className="aspect-square bg-gradient-to-br from-[#d0ba94]/20 to-[#faf5d1]/30 rounded-3xl p-8 border-2 border-[#d0ba94]/20">
                <div className="relative w-full h-full rounded-2xl overflow-hidden group">
                  <Image
                    src="/images/krishnpal-profile.jpg"
                    alt="Krishnpal Singh Chouhan - Engineering Manager"
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 400px"
                    priority
                  />
                  {/* Professional overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
              
              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 bg-card border rounded-lg p-3 shadow-lg"
              >
                <div className="text-xs font-medium text-primary">AI Expert</div>
              </motion.div>
              
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -left-4 bg-card border rounded-lg p-3 shadow-lg"
              >
                <div className="text-xs font-medium text-primary">13+ Years</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <div className="text-xs">Scroll to explore</div>
            <div className="w-6 h-10 border border-border rounded-full flex justify-center">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-1 h-3 bg-primary rounded-full mt-2"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
