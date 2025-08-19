import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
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
import {
  Database,
  Code,
  Terminal,
  Activity,
  BarChart3,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Zap,
  Shield,
  Lock,
  Wifi,
  Eye,
  Monitor,
} from "lucide-react";

// Simulated Database Operations
const simulateDatabase = {
  users: [
    {
      id: 1,
      firstName: "Alice",
      lastName: "Smith",
      email: "alice.smith@example.com",
      age: 30,
      createdAt: "2024-01-15",
    },
    {
      id: 2,
      firstName: "Bob",
      lastName: "Johnson",
      email: "bob.j@example.com",
      age: 24,
      createdAt: "2024-01-20",
    },
    {
      id: 3,
      firstName: "Carol",
      lastName: "Williams",
      email: "carol.w@example.com",
      age: 28,
      createdAt: "2024-02-01",
    },
    {
      id: 4,
      firstName: "David",
      lastName: "Brown",
      email: "david.brown@example.com",
      age: 35,
      createdAt: "2024-02-10",
    },
    {
      id: 5,
      firstName: "Eva",
      lastName: "Davis",
      email: "eva.davis@example.com",
      age: 27,
      createdAt: "2024-02-15",
    },
  ],
  analytics: {
    totalUsers: 5,
    activeUsers: 3,
    avgAge: 28.8,
    signupsThisMonth: 2,
    retentionRate: 85,
  },
};

// Real Script Execution Simulation
const executeScript = async (scriptName, onProgress, onOutput) => {
  const scripts = {
    generateData: async () => {
      onOutput("🚀 Starting data generation process...\n");
      onProgress(10);
      await new Promise((resolve) => setTimeout(resolve, 500));

      onOutput("📊 Creating user data structure...\n");
      onProgress(30);
      await new Promise((resolve) => setTimeout(resolve, 800));

      onOutput("✅ Generated 5 sample users:\n");
      simulateDatabase.users.forEach((user) => {
        onOutput(`   - ${user.firstName} ${user.lastName} (${user.email})\n`);
      });
      onProgress(70);
      await new Promise((resolve) => setTimeout(resolve, 600));

      onOutput("💾 Writing data to users.json...\n");
      onProgress(90);
      await new Promise((resolve) => setTimeout(resolve, 400));

      onOutput("✨ Data generation completed successfully!\n");
      onOutput(`📈 Total users created: ${simulateDatabase.users.length}\n`);
      onProgress(100);

      return { success: true, usersCreated: simulateDatabase.users.length };
    },

    readData: async () => {
      onOutput("📖 Reading user data from users.json...\n");
      onProgress(20);
      await new Promise((resolve) => setTimeout(resolve, 400));

      onOutput("🔍 Parsing JSON data...\n");
      onProgress(40);
      await new Promise((resolve) => setTimeout(resolve, 300));

      onOutput("👥 Found users:\n");
      onOutput("─".repeat(50) + "\n");
      simulateDatabase.users.forEach((user, index) => {
        onOutput(`${index + 1}. ${user.firstName} ${user.lastName}\n`);
        onOutput(`   📧 Email: ${user.email}\n`);
        onOutput(`   🎂 Age: ${user.age}\n`);
        onOutput(`   📅 Created: ${user.createdAt}\n\n`);
      });
      onProgress(80);
      await new Promise((resolve) => setTimeout(resolve, 500));

      onOutput("📊 Statistics:\n");
      onOutput(`   Total Users: ${simulateDatabase.analytics.totalUsers}\n`);
      onOutput(`   Average Age: ${simulateDatabase.analytics.avgAge}\n`);
      onOutput(`   Active Users: ${simulateDatabase.analytics.activeUsers}\n`);
      onProgress(100);

      return { success: true, usersRead: simulateDatabase.users.length };
    },

    addUser: async () => {
      onOutput("➕ Adding new user to database...\n");
      onProgress(15);
      await new Promise((resolve) => setTimeout(resolve, 400));

      const newUser = {
        id: simulateDatabase.users.length + 1,
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@example.com",
        age: 32,
        createdAt: new Date().toISOString().split("T")[0],
      };

      onOutput("🔍 Validating user data...\n");
      onProgress(35);
      await new Promise((resolve) => setTimeout(resolve, 300));

      onOutput("✅ Email format: Valid\n");
      onOutput("✅ Age range: Valid (18-100)\n");
      onOutput("✅ Required fields: Complete\n");
      onProgress(60);
      await new Promise((resolve) => setTimeout(resolve, 400));

      onOutput("🔄 Checking for duplicates...\n");
      onProgress(75);
      await new Promise((resolve) => setTimeout(resolve, 300));

      simulateDatabase.users.push(newUser);
      simulateDatabase.analytics.totalUsers++;

      onOutput(
        `👤 Successfully added: ${newUser.firstName} ${newUser.lastName}\n`
      );
      onOutput(`📧 Email: ${newUser.email}\n`);
      onOutput(`🆔 Assigned ID: ${newUser.id}\n`);
      onProgress(100);

      return { success: true, userAdded: newUser };
    },
  };

  return await scripts[scriptName]();
};

export default function EnhancedBackendDemo() {
  const [activeTab, setActiveTab] = useState("scripts");
  const [isExecuting, setIsExecuting] = useState(false);
  const [currentScript, setCurrentScript] = useState("");
  const [progress, setProgress] = useState(0);
  const [output, setOutput] = useState("");
  const [executionHistory, setExecutionHistory] = useState([]);
  const [systemMetrics, setSystemMetrics] = useState({
    cpuUsage: 0,
    memoryUsage: 0,
    diskUsage: 0,
    networkActivity: 0,
  });
  const [apiEndpoints] = useState([
    {
      method: "GET",
      path: "/api/users",
      description: "Retrieve all users",
      status: "Active",
    },
    {
      method: "POST",
      path: "/api/users",
      description: "Create new user",
      status: "Active",
    },
    {
      method: "GET",
      path: "/api/users/:id",
      description: "Get user by ID",
      status: "Active",
    },
    {
      method: "PUT",
      path: "/api/users/:id",
      description: "Update user",
      status: "Active",
    },
    {
      method: "DELETE",
      path: "/api/users/:id",
      description: "Delete user",
      status: "Active",
    },
    {
      method: "GET",
      path: "/api/analytics",
      description: "Get analytics data",
      status: "Beta",
    },
  ]);

  const outputRef = useRef(null);

  // Simulate system metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemMetrics({
        cpuUsage: Math.random() * 100,
        memoryUsage: 45 + Math.random() * 30,
        diskUsage: 60 + Math.random() * 20,
        networkActivity: Math.random() * 50,
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Auto-scroll output
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [output]);

  const handleExecuteScript = async (scriptName) => {
    if (isExecuting) return;

    setIsExecuting(true);
    setCurrentScript(scriptName);
    setProgress(0);
    setOutput("");

    const startTime = Date.now();

    try {
      const result = await executeScript(
        scriptName,
        (progressValue) => setProgress(progressValue),
        (outputText) => setOutput((prev) => prev + outputText)
      );

      const executionTime = Date.now() - startTime;
      const historyEntry = {
        id: Date.now(),
        script: scriptName,
        timestamp: new Date().toLocaleTimeString(),
        duration: executionTime,
        status: result.success ? "success" : "error",
        result,
      };

      setExecutionHistory((prev) => [historyEntry, ...prev.slice(0, 9)]);
    } catch (error) {
      setOutput((prev) => prev + `❌ Error: ${error.message}\n`);
    } finally {
      setIsExecuting(false);
      setCurrentScript("");
    }
  };

  const clearOutput = () => {
    setOutput("");
    setProgress(0);
  };

  const getMethodColor = (method) => {
    const colors = {
      GET: "bg-green-100 text-green-800",
      POST: "bg-blue-100 text-blue-800",
      PUT: "bg-yellow-100 text-yellow-800",
      DELETE: "bg-red-100 text-red-800",
    };
    return colors[method] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Enhanced Backend Demo
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Node.js JSON Data Management with Advanced Features
          </p>
        </motion.div>

        {/* System Status Bar */}
        <Card className="mb-6 bg-white/50 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-500" />
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    CPU Usage
                  </p>
                  <p className="font-semibold">
                    {systemMetrics.cpuUsage.toFixed(1)}%
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Monitor className="w-4 h-4 text-green-500" />
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Memory
                  </p>
                  <p className="font-semibold">
                    {systemMetrics.memoryUsage.toFixed(1)}%
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-purple-500" />
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Disk Usage
                  </p>
                  <p className="font-semibold">
                    {systemMetrics.diskUsage.toFixed(1)}%
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Wifi className="w-4 h-4 text-orange-500" />
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Network
                  </p>
                  <p className="font-semibold">
                    {systemMetrics.networkActivity.toFixed(1)} MB/s
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-6 bg-white/50 backdrop-blur-md border border-white/20">
            <TabsTrigger value="scripts">Scripts</TabsTrigger>
            <TabsTrigger value="database">Database</TabsTrigger>
            <TabsTrigger value="api">API Endpoints</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
          </TabsList>

          {/* Scripts Tab */}
          <TabsContent value="scripts" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Script Controls */}
              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Terminal className="w-5 h-5" />
                    Script Execution
                  </CardTitle>
                  <CardDescription>
                    Execute Node.js scripts with real-time output
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-3">
                    <Button
                      onClick={() => handleExecuteScript("generateData")}
                      disabled={isExecuting}
                      className="justify-start"
                      variant={
                        currentScript === "generateData" ? "default" : "outline"
                      }
                    >
                      <Database className="w-4 h-4 mr-2" />
                      Generate Sample Data
                    </Button>
                    <Button
                      onClick={() => handleExecuteScript("readData")}
                      disabled={isExecuting}
                      className="justify-start"
                      variant={
                        currentScript === "readData" ? "default" : "outline"
                      }
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Read User Data
                    </Button>
                    <Button
                      onClick={() => handleExecuteScript("addUser")}
                      disabled={isExecuting}
                      className="justify-start"
                      variant={
                        currentScript === "addUser" ? "default" : "outline"
                      }
                    >
                      <Users className="w-4 h-4 mr-2" />
                      Add New User
                    </Button>
                  </div>

                  {isExecuting && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          Executing {currentScript}...
                        </span>
                        <span className="text-sm font-semibold">
                          {progress}%
                        </span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button
                      onClick={clearOutput}
                      variant="outline"
                      size="sm"
                      disabled={isExecuting}
                    >
                      Clear Output
                    </Button>
                    <Button
                      onClick={() =>
                        setOutput(
                          (prev) =>
                            prev +
                            `[${new Date().toLocaleTimeString()}] Manual log entry\n`
                        )
                      }
                      variant="outline"
                      size="sm"
                      disabled={isExecuting}
                    >
                      Add Log
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Output Terminal */}
              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="w-5 h-5" />
                    Terminal Output
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    ref={outputRef}
                    className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm h-80 overflow-y-auto"
                  >
                    {output || "Ready to execute scripts...\n> "}
                    {isExecuting && (
                      <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{
                          duration: 1,
                          repeat: Number.POSITIVE_INFINITY,
                        }}
                        className="inline-block w-2 h-4 bg-green-400 ml-1"
                      />
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Execution History */}
            <Card className="bg-white/50 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle>Execution History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {executionHistory.length === 0 ? (
                    <p className="text-gray-500 text-center py-4">
                      No executions yet
                    </p>
                  ) : (
                    executionHistory.map((entry) => (
                      <div
                        key={entry.id}
                        className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          {entry.status === "success" ? (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-500" />
                          )}
                          <div>
                            <p className="font-semibold">{entry.script}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {entry.timestamp} • {entry.duration}ms
                            </p>
                          </div>
                        </div>
                        <Badge
                          variant={
                            entry.status === "success"
                              ? "default"
                              : "destructive"
                          }
                        >
                          {entry.status}
                        </Badge>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Database Tab */}
          <TabsContent value="database" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle>Database Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Total Users</span>
                      <Badge>{simulateDatabase.analytics.totalUsers}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Active Users</span>
                      <Badge variant="secondary">
                        {simulateDatabase.analytics.activeUsers}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Average Age</span>
                      <Badge variant="outline">
                        {simulateDatabase.analytics.avgAge}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Retention Rate</span>
                      <Badge className="bg-green-100 text-green-800">
                        {simulateDatabase.analytics.retentionRate}%
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2 bg-white/50 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle>User Records</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {simulateDatabase.users.map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                      >
                        <div>
                          <p className="font-semibold">
                            {user.firstName} {user.lastName}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {user.email}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm">Age: {user.age}</p>
                          <p className="text-xs text-gray-500">
                            {user.createdAt}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* API Endpoints Tab */}
          <TabsContent value="api" className="space-y-6">
            <Card className="bg-white/50 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle>RESTful API Endpoints</CardTitle>
                <CardDescription>
                  Available API routes and their status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {apiEndpoints.map((endpoint, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <Badge className={getMethodColor(endpoint.method)}>
                          {endpoint.method}
                        </Badge>
                        <div>
                          <p className="font-mono font-semibold">
                            {endpoint.path}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {endpoint.description}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={
                          endpoint.status === "Active" ? "default" : "secondary"
                        }
                      >
                        {endpoint.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        API Requests
                      </p>
                      <p className="text-2xl font-bold">1,247</p>
                    </div>
                    <BarChart3 className="w-8 h-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Response Time
                      </p>
                      <p className="text-2xl font-bold">45ms</p>
                    </div>
                    <Clock className="w-8 h-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Error Rate
                      </p>
                      <p className="text-2xl font-bold">0.2%</p>
                    </div>
                    <AlertCircle className="w-8 h-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Uptime
                      </p>
                      <p className="text-2xl font-bold">99.9%</p>
                    </div>
                    <Zap className="w-8 h-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Monitoring Tab */}
          <TabsContent value="monitoring" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle>System Health</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">CPU Usage</span>
                      <span className="text-sm font-semibold">
                        {systemMetrics.cpuUsage.toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={systemMetrics.cpuUsage} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Memory Usage</span>
                      <span className="text-sm font-semibold">
                        {systemMetrics.memoryUsage.toFixed(1)}%
                      </span>
                    </div>
                    <Progress
                      value={systemMetrics.memoryUsage}
                      className="h-2"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Disk Usage</span>
                      <span className="text-sm font-semibold">
                        {systemMetrics.diskUsage.toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={systemMetrics.diskUsage} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle>Security Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-green-500" />
                      <span>SSL Certificate</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Valid</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-green-500" />
                      <span>Data Encryption</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      Active
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-blue-500" />
                      <span>Monitoring</span>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">Enabled</Badge>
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
