"use client"

import { motion } from "framer-motion"
import { Award, Brain, Users, Zap } from "lucide-react"

export function AboutSection() {
  const achievements = [
    {
      icon: Brain,
      title: "AI-Driven Innovation",
      description: "Pioneered AI-powered development workflows, introducing automation that reduced onboarding time and streamlined documentation processes."
    },
    {
      icon: Zap,
      title: "Productivity Excellence",
      description: "Enabled 5-10× developer productivity improvements through integration of OpenAI APIs, intelligent abstraction, and reusable code generation patterns."
    },
    {
      icon: Users,
      title: "Team Leadership",
      description: "Successfully managed teams of 10+ engineers, driving sprint planning, mentoring, performance reviews, and cross-functional delivery."
    },
    {
      icon: Award,
      title: "Technical Innovation",
      description: "Built internal POCs for auto-classifying oncology reports and abstracting clinical context using AI models at Roche."
    }
  ]

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Engineering Leadership Excellence
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Proven track record of building and scaling high-performance engineering teams while driving 
              technical innovation in healthcare and finance domains.
            </p>
          </motion.div>

          {/* Professional Journey */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            
            {/* Left Column - Story */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                Technical Leader & Innovation Driver
              </h3>
              
              <div className="space-y-4 text-muted-foreground">
                <p className="leading-relaxed">
                  With <strong className="text-foreground">13+ years of experience</strong> in full-stack development, 
                  I&apos;ve evolved from a software engineer to an engineering manager who specializes in 
                  <strong className="text-primary"> AI-driven development workflows</strong>.
                </p>
                
                <p className="leading-relaxed">
                  At <strong className="text-foreground">Roche</strong>, I lead architectural decisions for 
                  modularizing large-scale oncology platforms, enabling scalable deployment and team autonomy. 
                  My focus on <strong className="text-primary">AI-powered automation</strong> has transformed 
                  how teams approach development challenges.
                </p>
                
                <p className="leading-relaxed">
                  Previously at <strong className="text-foreground">HSBC</strong> and 
                  <strong className="text-foreground"> JP Morgan Chase</strong>, I architected dynamic 
                  JSON-based hierarchical platforms and delivered redesigned trading interfaces that 
                  improved scalability to <strong className="text-primary">100K+ subscriptions</strong>.
                </p>
              </div>
            </motion.div>

            {/* Right Column - Stats & Highlights */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                Leadership Impact
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-primary">13+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div className="bg-card p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-primary">10+</div>
                  <div className="text-sm text-muted-foreground">Engineers Managed</div>
                </div>
                <div className="bg-card p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-primary">60%</div>
                  <div className="text-sm text-muted-foreground">Manual Ops Reduced</div>
                </div>
                <div className="bg-card p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-primary">75%</div>
                  <div className="text-sm text-muted-foreground">User Base Growth</div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Key Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "TypeScript", "JavaScript", "Angular", "React", "Node.js", 
                    "Python", "AWS", "AI/ML", "NGRX", "GraphQL"
                  ].map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Key Achievements Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + (index * 0.1) }}
                viewport={{ once: true }}
                className="bg-card p-6 rounded-lg border hover:shadow-lg transition-all duration-300 group"
              >
                <div className="mb-4">
                  <achievement.icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">
                  {achievement.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {achievement.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Professional Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary/5 to-secondary/5 p-8 rounded-2xl border">
              <blockquote className="text-lg md:text-xl text-foreground italic leading-relaxed">
                &quot;I believe in empowering engineering teams through AI-driven automation and intelligent tooling. 
                My approach focuses on building resilient, high-performance systems while fostering a culture of 
                continuous learning and innovation.&quot;
              </blockquote>
              <div className="mt-4 text-muted-foreground font-medium">
                — Engineering Philosophy
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
