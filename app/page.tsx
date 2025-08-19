import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code, Server, Palette, Zap, Globe } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(5,150,105,0.1),transparent_50%)] animate-pulse"></div>
      <div
        className="fixed inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(132,204,22,0.1),transparent_50%)] animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="relative z-10 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-slide-up">
            <h1 className="text-5xl font-bold gradient-text mb-4">Week 1 Assessment Projects</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Complete implementations of both Frontend and Backend Week 1 assessments with clean architecture, enhanced
              features, and modern design patterns.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="glass-effect hover:shadow-xl transition-all duration-500 group animate-fade-in">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Code className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
                  <div>
                    <CardTitle className="text-xl">Frontend Track</CardTitle>
                    <CardDescription>Enhanced Personal Profile Page</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Advanced React profile page with interactive animations, glass morphism effects, tabbed navigation,
                  and dynamic content management.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                    <span>Interactive animations & micro-interactions</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div
                      className="w-2 h-2 bg-secondary rounded-full animate-pulse"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <span>Glass morphism design with semantic tokens</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div
                      className="w-2 h-2 bg-accent rounded-full animate-pulse"
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                    <span>Advanced tabbed navigation system</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div
                      className="w-2 h-2 bg-chart-4 rounded-full animate-pulse"
                      style={{ animationDelay: "0.6s" }}
                    ></div>
                    <span>Dynamic skill progress & achievements</span>
                  </div>
                </div>
                <Link href="/frontend">
                  <Button className="w-full animate-glow group-hover:scale-105 transition-transform">
                    Explore Frontend Project
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card
              className="glass-effect hover:shadow-xl transition-all duration-500 group animate-fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Server className="h-8 w-8 text-blue-500 group-hover:scale-110 transition-transform" />
                  <div>
                    <CardTitle className="text-xl">Backend Track</CardTitle>
                    <CardDescription>Advanced Node.js & JSON Management</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Enhanced Node.js application with interactive script execution, real-time results display, and
                  comprehensive error handling.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    <span>Interactive script execution interface</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div
                      className="w-2 h-2 bg-green-500 rounded-full animate-pulse"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <span>Real-time execution results & metrics</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div
                      className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                    <span>Modular architecture with utilities</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div
                      className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"
                      style={{ animationDelay: "0.6s" }}
                    ></div>
                    <span>Advanced error handling & validation</span>
                  </div>
                </div>
                <Link href="/backend">
                  <Button
                    variant="outline"
                    className="w-full bg-transparent group-hover:scale-105 transition-transform"
                  >
                    Explore Backend Project
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <Card className="glass-effect animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <CardHeader>
              <CardTitle className="text-center text-2xl gradient-text">Enhanced Features & Architecture</CardTitle>
              <CardDescription className="text-center">
                Both projects exceed assessment requirements with professional enhancements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center space-y-3">
                  <Palette className="h-12 w-12 text-primary mx-auto animate-float" />
                  <h3 className="font-semibold">Modern Design System</h3>
                  <p className="text-sm text-muted-foreground">
                    Glass morphism effects, semantic design tokens, and advanced animations
                  </p>
                </div>
                <div className="text-center space-y-3">
                  <Zap className="h-12 w-12 text-secondary mx-auto animate-float" style={{ animationDelay: "1s" }} />
                  <h3 className="font-semibold">Interactive Features</h3>
                  <p className="text-sm text-muted-foreground">
                    Dynamic content, real-time updates, and engaging micro-interactions
                  </p>
                </div>
                <div className="text-center space-y-3">
                  <Globe className="h-12 w-12 text-accent mx-auto animate-float" style={{ animationDelay: "2s" }} />
                  <h3 className="font-semibold">Clean Architecture</h3>
                  <p className="text-sm text-muted-foreground">
                    Modular components, separation of concerns, and scalable structure
                  </p>
                </div>
              </div>

              <div className="text-center">
                <div className="inline-block font-mono text-sm bg-muted/50 p-4 rounded-lg">
                  <div className="space-y-1 text-left">
                    <div className="text-primary">📁 Enhanced Project Structure</div>
                    <div className="ml-4">🎨 frontend/ - Advanced React with animations</div>
                    <div className="ml-4">⚡ backend/ - Interactive Node.js demos</div>
                    <div className="ml-4">🔧 components/ - Reusable UI components</div>
                    <div className="ml-4">🎯 utils/ - Shared utilities & helpers</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
