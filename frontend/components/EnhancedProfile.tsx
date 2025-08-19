import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Moon,
  Sun,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Code,
  Zap,
  TrendingUp,
  Users,
  Award,
  Share2,
  Bell,
  Activity,
  BarChart3,
  Globe,
  Shield,
  Eye,
  MessageCircle,
} from "lucide-react";

// PWA Service Worker Registration
const registerServiceWorker = () => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => console.log("SW registered:", registration))
      .catch((error) => console.log("SW registration failed:", error));
  }
};

// Performance Monitor Hook
const usePerformanceMonitor = () => {
  const [metrics, setMetrics] = useState({
    loadTime: 0,
    renderTime: 0,
    memoryUsage: 0,
    fps: 0,
  });

  useEffect(() => {
    const startTime = performance.now();

    // Monitor load time
    window.addEventListener("load", () => {
      setMetrics((prev) => ({
        ...prev,
        loadTime: performance.now() - startTime,
      }));
    });

    // Monitor memory usage
    if ("memory" in performance) {
      const updateMemory = () => {
        setMetrics((prev) => ({
          ...prev,
          memoryUsage: (performance as any).memory.usedJSHeapSize / 1048576,
        }));
      };
      const memoryInterval = setInterval(updateMemory, 1000);
      return () => clearInterval(memoryInterval);
    }
  }, []);

  return metrics;
};

// Real-time Analytics Hook
const useAnalytics = () => {
  const [analytics, setAnalytics] = useState({
    pageViews: 0,
    timeOnPage: 0,
    interactions: 0,
    scrollDepth: 0,
  });

  useEffect(() => {
    const startTime = Date.now();
    let interactions = 0;

    // Track page views
    setAnalytics((prev) => ({ ...prev, pageViews: prev.pageViews + 1 }));

    // Track interactions
    const trackInteraction = () => {
      interactions++;
      setAnalytics((prev) => ({ ...prev, interactions }));
    };

    // Track scroll depth
    const trackScroll = () => {
      const scrollPercent =
        (window.scrollY / (document.body.scrollHeight - window.innerHeight)) *
        100;
      setAnalytics((prev) => ({
        ...prev,
        scrollDepth: Math.max(prev.scrollDepth, scrollPercent),
      }));
    };

    // Track time on page
    const timeInterval = setInterval(() => {
      setAnalytics((prev) => ({ ...prev, timeOnPage: Date.now() - startTime }));
    }, 1000);

    document.addEventListener("click", trackInteraction);
    document.addEventListener("scroll", trackScroll);

    return () => {
      clearInterval(timeInterval);
      document.removeEventListener("click", trackInteraction);
      document.removeEventListener("scroll", trackScroll);
    };
  }, []);

  return analytics;
};

export default function EnhancedProfile() {
  const [isDark, setIsDark] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [isOnline, setIsOnline] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);

  const metrics = usePerformanceMonitor();
  const analytics = useAnalytics();
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true });

  // Advanced Skills Data with Real-time Updates
  const [skills] = useState([
    {
      name: "React/Next.js",
      level: 95,
      category: "Frontend",
      trend: "+5%",
      projects: 12,
    },
    {
      name: "TypeScript",
      level: 90,
      category: "Language",
      trend: "+8%",
      projects: 10,
    },
    {
      name: "Node.js",
      level: 85,
      category: "Backend",
      trend: "+3%",
      projects: 8,
    },
    {
      name: "Python",
      level: 80,
      category: "Language",
      trend: "+12%",
      projects: 6,
    },
    {
      name: "PostgreSQL",
      level: 75,
      category: "Database",
      trend: "+7%",
      projects: 5,
    },
    {
      name: "AWS/Cloud",
      level: 70,
      category: "DevOps",
      trend: "+15%",
      projects: 4,
    },
    {
      name: "Docker",
      level: 65,
      category: "DevOps",
      trend: "+10%",
      projects: 3,
    },
    { name: "GraphQL", level: 60, category: "API", trend: "+20%", projects: 2 },
  ]);

  // Advanced Projects with Metrics
  const [projects] = useState([
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with real-time inventory",
      tech: ["React", "Node.js", "PostgreSQL", "Redis"],
      metrics: { users: 1250, uptime: "99.9%", performance: 95 },
      status: "Production",
      github: "https://github.com/user/ecommerce",
      live: "https://ecommerce-demo.com",
    },
    {
      id: 2,
      title: "AI Chat Application",
      description: "Real-time chat with AI integration and sentiment analysis",
      tech: ["Next.js", "WebSocket", "OpenAI", "MongoDB"],
      metrics: { users: 850, uptime: "99.5%", performance: 92 },
      status: "Beta",
      github: "https://github.com/user/ai-chat",
      live: "https://ai-chat-demo.com",
    },
    {
      id: 3,
      title: "Analytics Dashboard",
      description: "Real-time data visualization and business intelligence",
      tech: ["React", "D3.js", "Python", "FastAPI"],
      metrics: { users: 320, uptime: "99.8%", performance: 98 },
      status: "Development",
      github: "https://github.com/user/analytics",
      live: null,
    },
  ]);

  // Achievements System
  const [achievements] = useState([
    {
      id: 1,
      title: "Code Master",
      description: "1000+ commits this year",
      icon: Code,
      unlocked: true,
      date: "2024-01-15",
    },
    {
      id: 2,
      title: "Bug Hunter",
      description: "Fixed 50+ critical bugs",
      icon: Shield,
      unlocked: true,
      date: "2024-02-20",
    },
    {
      id: 3,
      title: "Performance Guru",
      description: "Optimized app performance by 40%",
      icon: Zap,
      unlocked: true,
      date: "2024-03-10",
    },
    {
      id: 4,
      title: "Team Player",
      description: "Mentored 5+ junior developers",
      icon: Users,
      unlocked: false,
      date: null,
    },
    {
      id: 5,
      title: "Innovation Award",
      description: "Implemented cutting-edge features",
      icon: Award,
      unlocked: true,
      date: "2024-04-05",
    },
  ]);

  // Real-time Data Simulation
  useEffect(() => {
    registerServiceWorker();

    // Online/Offline detection
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Simulate real-time notifications
    const notificationInterval = setInterval(() => {
      const notifications = [
        "New project milestone reached!",
        "Code review completed",
        "Performance metrics updated",
        "New skill badge earned",
      ];
      const randomNotification =
        notifications[Math.floor(Math.random() * notifications.length)];
      setNotifications((prev) => [
        ...prev.slice(-2),
        { id: Date.now(), message: randomNotification },
      ]);
    }, 10000);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      clearInterval(notificationInterval);
    };
  }, []);

  // Form Handling with Validation
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsFormSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsFormSubmitting(false);
    setFormData({ name: "", email: "", message: "" });
    alert("Message sent successfully!");
  };

  const formatTime = (ms) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    return minutes > 0 ? `${minutes}m ${seconds % 60}s` : `${seconds}s`;
  };

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        isDark
          ? "dark bg-gray-900"
          : "bg-gradient-to-br from-blue-50 via-white to-purple-50"
      }`}
    >
      {/* Performance & Analytics Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/10 backdrop-blur-md border-b border-white/20 p-2">
        <div className="flex items-center justify-between max-w-7xl mx-auto text-xs">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Activity className="w-3 h-3" />
              <span>Load: {metrics.loadTime.toFixed(0)}ms</span>
            </div>
            <div className="flex items-center gap-1">
              <BarChart3 className="w-3 h-3" />
              <span>Memory: {metrics.memoryUsage.toFixed(1)}MB</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              <span>Views: {analytics.pageViews}</span>
            </div>
            <div className="flex items-center gap-1">
              <Globe
                className={`w-3 h-3 ${
                  isOnline ? "text-green-500" : "text-red-500"
                }`}
              />
              <span>{isOnline ? "Online" : "Offline"}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsDark(!isDark)}
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <AnimatePresence>
        {notifications.map((notification, index) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            className="fixed top-16 right-4 z-40 bg-white/90 backdrop-blur-md border border-white/20 rounded-lg p-3 shadow-lg"
            style={{ top: `${4 + index * 4}rem` }}
          >
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-blue-500" />
              <span className="text-sm">{notification.message}</span>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      <div ref={containerRef} className="pt-16 px-4 max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="relative inline-block mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 20,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full blur-md opacity-30"
            />
            <img
              src="/placeholder.svg?height=120&width=120"
              alt="Profile"
              className="relative w-32 h-32 rounded-full border-4 border-white/50 shadow-2xl"
            />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Alex Johnson
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
            Full-Stack Developer & AI Enthusiast
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>Egypt, Cairo</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>Available for hire</span>
            </div>
          </div>
        </motion.div>

        {/* Enhanced Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 mb-8 bg-white/50 backdrop-blur-md border border-white/20">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Total Projects
                      </p>
                      <p className="text-3xl font-bold text-blue-600">24</p>
                    </div>
                    <Code className="w-8 h-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Years Experience
                      </p>
                      <p className="text-3xl font-bold text-green-600">5+</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Happy Clients
                      </p>
                      <p className="text-3xl font-bold text-purple-600">50+</p>
                    </div>
                    <Users className="w-8 h-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Code Quality
                      </p>
                      <p className="text-3xl font-bold text-orange-600">A+</p>
                    </div>
                    <Award className="w-8 h-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white/50 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle>About Me</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Passionate full-stack developer with 5+ years of experience
                  building scalable web applications. I specialize in React,
                  Node.js, and cloud technologies, with a strong focus on
                  performance optimization and user experience. Currently
                  exploring AI/ML integration in web applications and
                  contributing to open-source projects.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-white/50 backdrop-blur-md border-white/20">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-semibold">{skill.name}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {skill.category}
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary" className="mb-1">
                            {skill.trend}
                          </Badge>
                          <p className="text-xs text-gray-500">
                            {skill.projects} projects
                          </p>
                        </div>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        {skill.level}% proficiency
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-white/50 backdrop-blur-md border-white/20 h-full">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">
                          {project.title}
                        </CardTitle>
                        <Badge
                          variant={
                            project.status === "Production"
                              ? "default"
                              : project.status === "Beta"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {project.status}
                        </Badge>
                      </div>
                      <CardDescription>{project.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((tech) => (
                            <Badge
                              key={tech}
                              variant="outline"
                              className="text-xs"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Users
                            </p>
                            <p className="font-semibold">
                              {project.metrics.users}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Uptime
                            </p>
                            <p className="font-semibold">
                              {project.metrics.uptime}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Performance
                            </p>
                            <p className="font-semibold">
                              {project.metrics.performance}%
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 bg-transparent"
                          >
                            <Github className="w-4 h-4 mr-2" />
                            Code
                          </Button>
                          {project.live && (
                            <Button size="sm" className="flex-1">
                              <Globe className="w-4 h-4 mr-2" />
                              Live
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    className={`bg-white/50 backdrop-blur-md border-white/20 ${
                      achievement.unlocked
                        ? "ring-2 ring-yellow-400"
                        : "opacity-60"
                    }`}
                  >
                    <CardContent className="p-6 text-center">
                      <div
                        className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                          achievement.unlocked
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        <achievement.icon className="w-8 h-8" />
                      </div>
                      <h3 className="font-semibold mb-2">
                        {achievement.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        {achievement.description}
                      </p>
                      {achievement.unlocked && achievement.date && (
                        <p className="text-xs text-gray-500">
                          Earned on {achievement.date}
                        </p>
                      )}
                      {!achievement.unlocked && (
                        <Badge variant="outline">Locked</Badge>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Page Views
                      </p>
                      <p className="text-2xl font-bold">
                        {analytics.pageViews}
                      </p>
                    </div>
                    <Eye className="w-6 h-6 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Time on Page
                      </p>
                      <p className="text-2xl font-bold">
                        {formatTime(analytics.timeOnPage)}
                      </p>
                    </div>
                    <Activity className="w-6 h-6 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Interactions
                      </p>
                      <p className="text-2xl font-bold">
                        {analytics.interactions}
                      </p>
                    </div>
                    <MessageCircle className="w-6 h-6 text-purple-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Scroll Depth
                      </p>
                      <p className="text-2xl font-bold">
                        {analytics.scrollDepth.toFixed(0)}%
                      </p>
                    </div>
                    <BarChart3 className="w-6 h-6 text-orange-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white/50 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Load Time
                    </p>
                    <Progress
                      value={Math.min(100, (3000 - metrics.loadTime) / 30)}
                      className="h-2"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      {metrics.loadTime.toFixed(0)}ms
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Memory Usage
                    </p>
                    <Progress
                      value={Math.min(100, (100 - metrics.memoryUsage) / 1)}
                      className="h-2"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      {metrics.memoryUsage.toFixed(1)}MB
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Overall Score
                    </p>
                    <Progress value={95} className="h-2" />
                    <p className="text-xs text-gray-500 mt-1">95/100</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contact Tab */}
          <TabsContent value="contact" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle>Get in Touch</CardTitle>
                  <CardDescription>
                    Let's discuss your next project
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <Input
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                    <div>
                      <Textarea
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                        required
                        rows={4}
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isFormSubmitting}
                    >
                      {isFormSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-blue-500" />
                    <span>alex.johnson@email.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-green-500" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-red-500" />
                    <span>Egypt, Cairo</span>
                  </div>

                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      Follow me on social media
                    </p>
                    <div className="flex gap-4">
                      <Button variant="outline" size="sm">
                        <Github className="w-4 h-4 mr-2" />
                        GitHub
                      </Button>
                      <Button variant="outline" size="sm">
                        <Linkedin className="w-4 h-4 mr-2" />
                        LinkedIn
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
