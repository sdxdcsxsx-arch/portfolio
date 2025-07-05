"use client"

import { motion } from "framer-motion"
import { Brain, Code, Database, Globe, Palette, Server } from "lucide-react"

export function SkillsSection() {
  const skillCategories = [
    {
      icon: Brain,
      title: "AI & Machine Learning",
      description: "AI-driven development workflows and automation",
      skills: [
        { name: "OpenAI APIs", level: 95 },
        { name: "AI Automation", level: 90 },
        { name: "ML Models", level: 85 },
        { name: "NLP Processing", level: 80 }
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Code,
      title: "Frontend Development",
      description: "Modern frontend frameworks and libraries",
      skills: [
        { name: "TypeScript", level: 95 },
        { name: "JavaScript", level: 95 },
        { name: "Angular", level: 90 },
        { name: "React.js", level: 85 }
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Server,
      title: "Backend Development",
      description: "Scalable backend systems and APIs",
      skills: [
        { name: "Node.js", level: 90 },
        { name: "Python", level: 85 },
        { name: "Java", level: 80 },
        { name: "GraphQL", level: 85 }
      ],
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Database,
      title: "State Management",
      description: "Complex application state handling",
      skills: [
        { name: "NGRX/NGRX Store", level: 90 },
        { name: "Redux", level: 85 },
        { name: "React Query", level: 80 },
        { name: "Context API", level: 85 }
      ],
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Globe,
      title: "Cloud & DevOps",
      description: "Cloud platforms and deployment automation",
      skills: [
        { name: "AWS", level: 85 },
        { name: "CI/CD", level: 90 },
        { name: "Docker", level: 80 },
        { name: "Webpack", level: 85 }
      ],
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: Palette,
      title: "Design & Testing",
      description: "UI/UX design and quality assurance",
      skills: [
        { name: "Figma", level: 80 },
        { name: "Jest", level: 85 },
        { name: "Visual Design", level: 75 },
        { name: "Data Visualization", level: 80 }
      ],
      color: "from-pink-500 to-rose-500"
    }
  ]

  const leadershipSkills = [
    { name: "Team Management", level: 95 },
    { name: "Technical Architecture", level: 90 },
    { name: "Cross-functional Delivery", level: 90 },
    { name: "Agile/Scrum", level: 85 },
    { name: "Mentoring", level: 90 },
    { name: "Communication", level: 95 }
  ]

  return (
    <section id="skills" className="py-20 bg-background">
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
              Technical Expertise & Leadership
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Comprehensive skill set spanning AI-driven development, full-stack engineering, 
              and engineering management with proven leadership experience.
            </p>
          </motion.div>

          {/* Technical Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-6 rounded-xl border hover:shadow-lg transition-all duration-300 group"
              >
                {/* Category Header */}
                <div className="mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} p-3 mb-3 group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {category.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {category.description}
                  </p>
                </div>

                {/* Skills List */}
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name} className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-foreground">
                          {skill.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: (index * 0.1) + (skillIndex * 0.1) }}
                          viewport={{ once: true }}
                          className={`h-2 rounded-full bg-gradient-to-r ${category.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Leadership & Management Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-primary/5 to-secondary/5 p-8 rounded-2xl border"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Leadership & Management Excellence
              </h3>
              <p className="text-muted-foreground">
                Proven track record in engineering management and team leadership
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {leadershipSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + (index * 0.1) }}
                  viewport={{ once: true }}
                  className="bg-card p-4 rounded-lg border"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-foreground">
                      {skill.name}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.8 + (index * 0.1) }}
                      viewport={{ once: true }}
                      className="h-2 rounded-full bg-gradient-to-r from-primary to-primary/80"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Professional Certifications & Awards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 grid md:grid-cols-2 gap-8"
          >
            {/* Awards */}
            <div className="bg-card p-6 rounded-xl border">
              <h4 className="text-xl font-semibold text-foreground mb-4">
                Recognition & Awards
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <div className="font-medium text-foreground">
                      Reusable Micro-Front-End Excellence
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Awarded for developing innovative reusable micro-front-end architecture
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <div className="font-medium text-foreground">
                      Double Hackathon Winner
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Secured both first and second place in the same hackathon event
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="bg-card p-6 rounded-xl border">
              <h4 className="text-xl font-semibold text-foreground mb-4">
                Education & Learning
              </h4>
              <div className="space-y-3">
                <div>
                  <div className="font-medium text-foreground">
                    B.Tech, Computer Science
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Sanghvi Innovative Academy, Indore, MP
                  </div>
                  <div className="text-xs text-muted-foreground">
                    2010 – 2014
                  </div>
                </div>
                <div className="mt-4">
                  <div className="font-medium text-foreground text-sm mb-2">
                    Continuous Learning Focus:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["AI/ML", "Cloud Architecture", "Leadership", "System Design"].map((area) => (
                      <span 
                        key={area}
                        className="px-2 py-1 bg-primary/10 text-primary rounded text-xs"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
