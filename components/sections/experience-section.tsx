"use client"

import { motion } from "framer-motion"
import { Building, Calendar, MapPin, Users, Zap, TrendingUp } from "lucide-react"

export function ExperienceSection() {
  const experiences = [
    {
      company: "Roche",
      role: "Front-end Tech Lead",
      duration: "April 2022 – Present",
      location: "Pune, India",
      type: "current",
      technologies: ["JavaScript", "TypeScript", "Angular", "React.js", "Python", "AWS", "AI"],
      achievements: [
        "Introduced AI-powered development workflows to accelerate code generation and reduce onboarding time",
        "Enabled 5–10× developer productivity improvements through OpenAI APIs integration",
        "Led architectural decisions for modularizing large-scale oncology platform",
        "Built internal POCs for auto-classifying oncology reports using AI models",
        "Managed team of 10 engineers with sprint planning and performance reviews",
        "Integrated EMR systems (Cerner, Epic) using SMART on FHIR"
      ],
      highlights: [
        { metric: "5-10×", description: "Productivity Improvement" },
        { metric: "10+", description: "Engineers Managed" },
        { metric: "100%", description: "AI Workflow Adoption" }
      ]
    },
    {
      company: "HSBC",
      role: "Tech Lead",
      duration: "May 2019 - April 2022",
      location: "Pune, India",
      type: "past",
      technologies: ["JavaScript", "TypeScript", "Angular", "Node", "Java", "HTML", "CSS", "SCSS"],
      achievements: [
        "Architected dynamic JSON-based hierarchical platform streamlining reporting workflows",
        "Reduced manual operations by 60% through automation",
        "Implemented scalable backend interfaces supporting evidence tracking",
        "Designed reusable frontend and backend modules adopted by 20+ teams",
        "Led cross-functional initiatives improving operational efficiency"
      ],
      highlights: [
        { metric: "60%", description: "Manual Ops Reduced" },
        { metric: "20+", description: "Teams Adopted Solutions" },
        { metric: "3×", description: "Faster Reporting" }
      ]
    },
    {
      company: "JP Morgan Chase and Co.",
      role: "Associate",
      duration: "June 2018 - May 2019",
      location: "Bangalore, India", 
      type: "past",
      technologies: ["JavaScript", "TypeScript", "Angular", "React", "Node", "Python", "HTML", "CSS/SCSS"],
      achievements: [
        "Delivered redesigned grid interface for trade data with improved performance",
        "Boosted platform scalability leading to 100K+ subscriptions",
        "Increased user base growth from 45% to 75%",
        "Contributed to reusable backend toolkit promoting standardization",
        "Enhanced backend query performance for trading applications"
      ],
      highlights: [
        { metric: "100K+", description: "Platform Subscriptions" },
        { metric: "75%", description: "User Base Growth" },
        { metric: "3×", description: "Query Performance" }
      ]
    },
    {
      company: "HPE",
      role: "Telecom Analytics Engineer",
      duration: "Jan 2017 – June 2018",
      location: "Bangalore, India",
      type: "past", 
      technologies: ["JavaScript", "AngularJS", "jQuery", "Ajax", "HTML5", "CSS3", "Bootstrap", "Hadoop"],
      achievements: [
        "Developed configurable views and components for telecom analytics project",
        "Enabled different teams to create custom data analysis views",
        "Implemented features for scheduling data within the project",
        "Optimized RPM installation process reducing deployment time from 1 hour to 3 minutes"
      ],
      highlights: [
        { metric: "95%", description: "Deployment Time Saved" },
        { metric: "5+", description: "Teams Empowered" },
        { metric: "100%", description: "Custom View Adoption" }
      ]
    },
    {
      company: "BrainTreeHR",
      role: "Sr. Software Services Engineer",
      duration: "Aug 2016 – Jan 2017",
      location: "Bangalore, India",
      type: "past",
      technologies: ["JavaScript", "AngularJS", "jQuery", "Ajax", "HTML5", "CSS3", "Bootstrap"],
      achievements: [
        "Utilized low-latency tool to display real-time current flowing paths and alarms",
        "Integrated hardware API seamlessly ensuring zero downtime",
        "Achieved high reliability and uninterrupted operation during power outages",
        "Implemented robust monitoring and alerting systems"
      ],
      highlights: [
        { metric: "0%", description: "Downtime Achieved" },
        { metric: "100%", description: "Reliability Score" },
        { metric: "24/7", description: "System Availability" }
      ]
    },
    {
      company: "BitLevel International",
      role: "Software Engineer",
      duration: "Jan 2012 – Aug 2016",
      location: "Indore, India",
      type: "past",
      technologies: ["AngularJS", "JavaScript", "jQuery", "Ajax", "HTML5", "CSS3", "Bootstrap", "PHP", "Node", "WordPress", "Magento"],
      achievements: [
        "Created commerce, Point of Sales, School, and Education portals",
        "Developed web applications for KPI reports and analytics",
        "Built full-stack solutions from conception to deployment",
        "Established foundation for modern web development practices"
      ],
      highlights: [
        { metric: "10+", description: "Projects Delivered" },
        { metric: "4.5", description: "Years Experience" },
        { metric: "100%", description: "Client Satisfaction" }
      ]
    }
  ]

  return (
    <section id="experience" className="py-20 bg-muted/30">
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
              Professional Journey
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              13+ years of progressive growth from Software Engineer to Engineering Manager, 
              spanning healthcare, finance, and technology domains.
            </p>
          </motion.div>

          {/* Experience Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-border"></div>

            {/* Experience Cards */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={`${exp.company}-${exp.role}`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col`}
                >
                  {/* Timeline Dot */}
                  <div className={`absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full border-4 border-background z-10 ${
                    exp.type === 'current' ? 'bg-primary' : 'bg-muted-foreground'
                  }`}></div>

                  {/* Content Card */}
                  <div className={`w-full md:w-5/12 ml-20 md:ml-0 ${
                    index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                  }`}>
                    <div className={`bg-card p-6 rounded-xl border shadow-sm hover:shadow-lg transition-all duration-300 ${
                      exp.type === 'current' ? 'ring-2 ring-primary/20' : ''
                    }`}>
                      
                      {/* Company Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Building className="w-5 h-5 text-primary" />
                            <h3 className="text-xl font-bold text-foreground">
                              {exp.company}
                            </h3>
                            {exp.type === 'current' && (
                              <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
                                Current
                              </span>
                            )}
                          </div>
                          <h4 className="text-lg font-semibold text-primary mb-2">
                            {exp.role}
                          </h4>
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {exp.duration}
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {exp.location}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Key Highlights */}
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        {exp.highlights.map((highlight, idx) => (
                          <div key={idx} className="text-center p-3 bg-muted/50 rounded-lg">
                            <div className="text-lg font-bold text-primary">
                              {highlight.metric}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {highlight.description}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Technologies */}
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <span 
                              key={tech}
                              className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Achievements */}
                      <div>
                        <h5 className="font-semibold text-foreground mb-2 text-sm">
                          Key Achievements:
                        </h5>
                        <ul className="space-y-1">
                          {exp.achievements.slice(0, 3).map((achievement, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Career Growth Summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="mt-16 bg-gradient-to-r from-primary/5 to-secondary/5 p-8 rounded-2xl border"
          >
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Career Growth Trajectory
              </h3>
              <p className="text-muted-foreground">
                From Software Engineer to Engineering Manager - A journey of continuous learning and leadership
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="font-bold text-2xl text-foreground">10+</div>
                <div className="text-sm text-muted-foreground">Engineers Managed</div>
              </div>
              <div className="text-center">
                <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="font-bold text-2xl text-foreground">13+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <Zap className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="font-bold text-2xl text-foreground">5×</div>
                <div className="text-sm text-muted-foreground">Productivity Gains</div>
              </div>
              <div className="text-center">
                <Building className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="font-bold text-2xl text-foreground">6</div>
                <div className="text-sm text-muted-foreground">Companies</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
