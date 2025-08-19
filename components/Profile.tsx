import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Moon,
  Sun,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Code,
  Database,
  Palette,
  Smartphone,
} from "lucide-react";

export default function Profile() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [greeting, setGreeting] = useState("");

  // Dynamic greeting based on time of day
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Good Morning! 🌅");
    } else if (hour < 18) {
      setGreeting("Good Afternoon! ☀️");
    } else {
      setGreeting("Good Evening! 🌙");
    }
  }, []);

  // Dark mode toggle
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  const skills = [
    { name: "JavaScript", level: 85, icon: Code },
    { name: "React", level: 80, icon: Code },
    { name: "Node.js", level: 75, icon: Database },
    { name: "CSS/Tailwind", level: 90, icon: Palette },
    { name: "Mobile Development", level: 70, icon: Smartphone },
    { name: "Git/GitHub", level: 85, icon: Github },
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack web application with React and Node.js",
      tech: ["React", "Node.js", "MongoDB"],
      status: "In Progress",
    },
    {
      title: "Task Management App",
      description: "Mobile-first productivity app with real-time sync",
      tech: ["React Native", "Firebase"],
      status: "Completed",
    },
    {
      title: "Portfolio Website",
      description: "Responsive personal portfolio with modern design",
      tech: ["Next.js", "Tailwind CSS"],
      status: "Completed",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-sans font-bold text-xl text-primary">
              Alex Johnson
            </div>
            <div className="hidden md:flex space-x-8">
              <a
                href="#about"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                About
              </a>
              <a
                href="#skills"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Skills
              </a>
              <a
                href="#projects"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Contact
              </a>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className="ml-4 bg-transparent"
            >
              {isDarkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
          </div>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="py-20 text-center">
          <div className="mb-8">
            <img
              src="/placeholder.svg?height=150&width=150"
              alt="Alex Johnson"
              className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-primary/20"
            />
            <h1 className="text-4xl md:text-6xl font-sans font-bold text-foreground mb-4">
              Alex Johnson
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-6 font-serif">
              Aspiring Developer | Problem Solver | Lifelong Learner
            </p>
            <div className="text-lg text-accent font-medium mb-8">
              {greeting}
            </div>
            <Button size="lg" className="mr-4">
              View My Work
            </Button>
            <Button variant="outline" size="lg">
              Download Resume
            </Button>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sans font-bold text-foreground mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8">
              <p className="text-lg font-serif leading-relaxed text-muted-foreground">
                I'm a passionate aspiring developer with a strong foundation in
                modern web technologies. My journey began with curiosity about
                how websites work, and has evolved into a deep appreciation for
                clean code, user experience, and innovative solutions. I thrive
                on learning new technologies and applying them to solve
                real-world problems.
              </p>
              <p className="text-lg font-serif leading-relaxed text-muted-foreground mt-4">
                When I'm not coding, you can find me exploring the latest tech
                trends, contributing to open-source projects, or mentoring
                fellow developers in the community. I believe in the power of
                collaboration and continuous learning.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sans font-bold text-foreground mb-4">
              Skills & Technologies
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <Card
                  key={index}
                  className="hover:shadow-lg transition-shadow duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <IconComponent className="h-6 w-6 text-primary mr-3" />
                      <h3 className="font-sans font-semibold text-foreground">
                        {skill.name}
                      </h3>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {skill.level}% Proficiency
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sans font-bold text-foreground mb-4">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-sans font-semibold text-foreground text-lg">
                      {project.title}
                    </h3>
                    <Badge
                      variant={
                        project.status === "Completed" ? "default" : "secondary"
                      }
                    >
                      {project.status}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground font-serif mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="outline"
                        className="text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full bg-transparent"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Project
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sans font-bold text-foreground mb-4">
              Get In Touch
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <p className="text-center text-muted-foreground font-serif mb-8">
                I'm always open to discussing new opportunities, collaborations,
                or just having a chat about technology.
              </p>
              <div className="flex justify-center space-x-6">
                <Button
                  variant="outline"
                  size="lg"
                  className="flex items-center bg-transparent"
                >
                  <Mail className="h-5 w-5 mr-2" />
                  alex.johnson@email.com
                </Button>
              </div>
              <div className="flex justify-center space-x-4 mt-6">
                <Button variant="ghost" size="sm">
                  <Linkedin className="h-5 w-5 mr-2" />
                  LinkedIn
                </Button>
                <Button variant="ghost" size="sm">
                  <Github className="h-5 w-5 mr-2" />
                  GitHub
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-muted py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted-foreground font-serif">
            © 2024 Alex Johnson. Built with React and Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
