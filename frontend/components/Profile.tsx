"use client";
import { useState, useEffect } from "react";
import {
  Moon,
  Sun,
  Mail,
  Github,
  Linkedin,
  MapPin,
  Calendar,
  Code,
  Database,
  Palette,
  Smartphone,
  Trophy,
  Star,
  Zap,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Profile() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [greeting, setGreeting] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [skillProgress, setSkillProgress] = useState<{ [key: string]: number }>(
    {}
  );
  const [achievements, setAchievements] = useState(0);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 17) setGreeting("Good afternoon");
    else setGreeting("Good evening");

    setIsVisible(true);

    const timer = setTimeout(() => {
      skills.forEach((skill, index) => {
        setTimeout(() => {
          setSkillProgress((prev) => ({ ...prev, [skill.name]: skill.level }));
        }, index * 200);
      });
    }, 500);

    const achievementTimer = setTimeout(() => {
      setAchievements(3);
    }, 2000);

    return () => {
      clearTimeout(timer);
      clearTimeout(achievementTimer);
    };
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  const skills = [
    { name: "React", level: 90, icon: Code, category: "Frontend" },
    { name: "JavaScript", level: 85, icon: Code, category: "Language" },
    { name: "Node.js", level: 80, icon: Database, category: "Backend" },
    { name: "CSS/Tailwind", level: 88, icon: Palette, category: "Styling" },
    {
      name: "Responsive Design",
      level: 92,
      icon: Smartphone,
      category: "Design",
    },
    { name: "TypeScript", level: 82, icon: Code, category: "Language" },
    { name: "Next.js", level: 87, icon: Code, category: "Framework" },
    { name: "MongoDB", level: 75, icon: Database, category: "Database" },
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack React application with payment integration and real-time inventory management",
      tech: ["React", "Node.js", "MongoDB", "Stripe", "Socket.io"],
      status: "Completed",
      featured: true,
      metrics: { users: "10K+", performance: "98%", uptime: "99.9%" },
    },
    {
      title: "Task Management App",
      description:
        "Collaborative project management tool with real-time updates and team collaboration features",
      tech: ["Next.js", "Socket.io", "PostgreSQL", "Redis"],
      status: "In Progress",
      featured: true,
      metrics: { teams: "500+", tasks: "50K+", satisfaction: "4.8/5" },
    },
    {
      title: "Weather Dashboard",
      description:
        "Interactive weather application with data visualization and location-based forecasting",
      tech: ["React", "Chart.js", "Weather API", "Geolocation"],
      status: "Completed",
      featured: false,
      metrics: { accuracy: "95%", cities: "1000+", requests: "1M+" },
    },
    {
      title: "AI Chat Assistant",
      description:
        "Intelligent chatbot with natural language processing and context awareness",
      tech: ["Python", "OpenAI", "FastAPI", "WebSocket"],
      status: "Completed",
      featured: true,
      metrics: { conversations: "25K+", accuracy: "92%", response: "<200ms" },
    },
  ];

  const achievementsList = [
    { name: "Full-Stack Master", icon: Trophy, unlocked: achievements >= 1 },
    { name: "Performance Expert", icon: Zap, unlocked: achievements >= 2 },
    { name: "Innovation Leader", icon: Star, unlocked: achievements >= 3 },
    { name: "Code Quality Champion", icon: Target, unlocked: false },
  ];

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        isDarkMode ? "dark" : ""
      }`}
    >
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background relative overflow-hidden">
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(5,150,105,0.1),transparent_50%)] animate-pulse"></div>
        <div
          className="fixed inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(132,204,22,0.1),transparent_50%)] animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>

        {/* Header */}
        <header className="sticky top-0 z-50 glass-effect border-b border-border">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <nav className="hidden md:flex space-x-8">
              {["overview", "skills", "projects", "achievements"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`capitalize transition-colors ${
                    activeTab === tab
                      ? "text-primary font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className="flex items-center gap-2 glass-effect animate-glow bg-transparent"
            >
              {isDarkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
              {isDarkMode ? "Light" : "Dark"}
            </Button>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 py-12 relative z-10">
          {/* Hero Section */}
          <section
            className={`text-center mb-16 transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="mb-8">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground text-4xl font-bold animate-float shadow-lg">
                AS
              </div>
              <h1 className="text-5xl font-bold gradient-text mb-4 font-serif">
                Abd Elrahman Saeed
              </h1>
              <p
                className="text-xl text-primary mb-2 animate-fade-in"
                style={{ animationDelay: "0.5s" }}
              >
                Full-Stack Developer & Innovation Catalyst
              </p>
              <p
                className="text-lg text-muted-foreground animate-fade-in"
                style={{ animationDelay: "0.7s" }}
              >
                {greeting}! Welcome to my enhanced digital portfolio.
              </p>
            </div>
            <div
              className="flex items-center justify-center gap-6 text-muted-foreground animate-fade-in"
              style={{ animationDelay: "0.9s" }}
            >
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Egypt, Cairo</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-secondary" />
                <span>Available for opportunities</span>
              </div>
            </div>
          </section>

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="space-y-8"
          >
            <TabsList className="grid w-full grid-cols-4 glass-effect">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="skills">Skills</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
              <TabsTrigger value="achievements">Achievements</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-8">
              {/* About Section */}
              <Card className="glass-effect animate-slide-up">
                <CardHeader>
                  <CardTitle className="text-2xl font-serif gradient-text">
                    About Me
                  </CardTitle>
                  <CardDescription>
                    Passionate about creating exceptional digital experiences
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    I'm a dedicated full-stack developer with a passion for
                    creating intuitive and efficient web applications. With
                    expertise in modern JavaScript frameworks and a keen eye for
                    design, I bridge the gap between functionality and user
                    experience. I thrive in collaborative environments and am
                    always eager to learn new technologies that can enhance my
                    development toolkit.
                  </p>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="glass-effect text-center animate-fade-in">
                  <CardContent className="pt-6">
                    <div className="text-3xl font-bold text-primary mb-2">
                      50+
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Projects Completed
                    </div>
                  </CardContent>
                </Card>
                <Card
                  className="glass-effect text-center animate-fade-in"
                  style={{ animationDelay: "0.2s" }}
                >
                  <CardContent className="pt-6">
                    <div className="text-3xl font-bold text-secondary mb-2">
                      3+
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Years Experience
                    </div>
                  </CardContent>
                </Card>
                <Card
                  className="glass-effect text-center animate-fade-in"
                  style={{ animationDelay: "0.4s" }}
                >
                  <CardContent className="pt-6">
                    <div className="text-3xl font-bold text-accent mb-2">
                      100K+
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Lines of Code
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="skills" className="space-y-8">
              <Card className="glass-effect animate-slide-up">
                <CardHeader>
                  <CardTitle className="text-2xl font-serif gradient-text">
                    Technical Skills
                  </CardTitle>
                  <CardDescription>
                    Proficiency levels in key technologies with animated
                    progress
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {skills.map((skill, index) => {
                      const Icon = skill.icon;
                      return (
                        <div
                          key={skill.name}
                          className="space-y-3 animate-fade-in"
                          style={{ animationDelay: `${index * 0.1}s` }}
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="h-5 w-5 text-primary" />
                            <span className="font-medium">{skill.name}</span>
                            <Badge
                              variant="outline"
                              className="text-xs ml-auto"
                            >
                              {skill.category}
                            </Badge>
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">
                                Proficiency
                              </span>
                              <span className="font-medium">
                                {skillProgress[skill.name] || 0}%
                              </span>
                            </div>
                            <Progress
                              value={skillProgress[skill.name] || 0}
                              className="h-2 animate-glow"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="projects" className="space-y-8">
              <Card className="glass-effect animate-slide-up">
                <CardHeader>
                  <CardTitle className="text-2xl font-serif gradient-text">
                    Featured Projects
                  </CardTitle>
                  <CardDescription>
                    Recent work and personal projects with detailed metrics
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {projects.map((project, index) => (
                      <Card
                        key={index}
                        className="glass-effect hover:shadow-xl transition-all duration-500 group animate-fade-in"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <CardTitle className="text-lg group-hover:text-primary transition-colors">
                              {project.title}
                            </CardTitle>
                            <div className="flex gap-2">
                              <Badge
                                variant={
                                  project.status === "Completed"
                                    ? "default"
                                    : "secondary"
                                }
                              >
                                {project.status}
                              </Badge>
                              {project.featured && (
                                <Badge
                                  variant="outline"
                                  className="text-accent border-accent"
                                >
                                  Featured
                                </Badge>
                              )}
                            </div>
                          </div>
                          <CardDescription>
                            {project.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech) => (
                              <Badge
                                key={tech}
                                variant="outline"
                                className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors"
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                          <div className="grid grid-cols-3 gap-2 text-center">
                            {Object.entries(project.metrics).map(
                              ([key, value]) => (
                                <div key={key} className="space-y-1">
                                  <div className="text-sm font-medium text-primary">
                                    {value}
                                  </div>
                                  <div className="text-xs text-muted-foreground capitalize">
                                    {key}
                                  </div>
                                </div>
                              )
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="achievements" className="space-y-8">
              <Card className="glass-effect animate-slide-up">
                <CardHeader>
                  <CardTitle className="text-2xl font-serif gradient-text">
                    Achievements & Milestones
                  </CardTitle>
                  <CardDescription>
                    Professional accomplishments and recognition
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {achievementsList.map((achievement, index) => {
                      const Icon = achievement.icon;
                      return (
                        <Card
                          key={index}
                          className={`transition-all duration-500 ${
                            achievement.unlocked
                              ? "glass-effect animate-glow"
                              : "opacity-50"
                          }`}
                        >
                          <CardContent className="p-6 flex items-center gap-4">
                            <Icon
                              className={`h-8 w-8 ${
                                achievement.unlocked
                                  ? "text-accent animate-pulse"
                                  : "text-muted-foreground"
                              }`}
                            />
                            <div>
                              <h3 className="font-medium">
                                {achievement.name}
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                {achievement.unlocked
                                  ? "Unlocked!"
                                  : "In Progress..."}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Contact Section */}
          <section className="mt-16">
            <Card className="glass-effect animate-slide-up">
              <CardHeader>
                <CardTitle className="text-2xl font-serif gradient-text">
                  Get In Touch
                </CardTitle>
                <CardDescription>
                  Let's connect and discuss opportunities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  <Button
                    variant="outline"
                    className="flex items-center gap-2 glass-effect hover:scale-105 transition-transform bg-transparent"
                  >
                    <Mail className="h-4 w-4" />
                    abdelrahmansaeed26022020@gmail.com
                  </Button>
                  <Button
                    variant="outline"
                    className="flex items-center gap-2 glass-effect hover:scale-105 transition-transform bg-transparent"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn Profile
                  </Button>
                  <Button
                    variant="outline"
                    className="flex items-center gap-2 glass-effect hover:scale-105 transition-transform bg-transparent"
                  >
                    <Github className="h-4 w-4" />
                    GitHub Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>
        </main>

        {/* Footer */}
        <footer className="glass-effect border-t border-border py-8 mt-16">
          <div className="max-w-6xl mx-auto px-6 text-center text-muted-foreground">
            <p>&copy; 2025 Abd Elrahman Saeed. All rights reserved.</p>
            <p className="text-sm mt-2">
              Built with React, Next.js, Tailwind CSS, and enhanced with modern
              design patterns
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
