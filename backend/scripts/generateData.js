// Node.js script for generating sample user data
// Week 1 Backend Assessment - JSON Data Handling - Enhanced Version

const fs = require("fs")
const path = require("path")
const crypto = require("crypto")

const users = [
  {
    id: 1,
    firstName: "Alice",
    lastName: "Smith",
    email: "alice.smith@example.com",
    age: 30,
    department: "Engineering",
    joinDate: "2023-01-15",
    skills: ["JavaScript", "React", "Node.js", "TypeScript", "AWS"],
    isActive: true,
    lastLogin: "2024-01-20T10:30:00.000Z",
    profileCompleteness: 95,
    projects: 12,
    performance: { rating: 4.8, reviews: 15 },
  },
  {
    id: 2,
    firstName: "Bob",
    lastName: "Johnson",
    email: "bob.j@example.com",
    age: 24,
    department: "Design",
    joinDate: "2023-03-22",
    skills: ["UI/UX", "Figma", "CSS", "Adobe Creative Suite", "Prototyping"],
    isActive: true,
    lastLogin: "2024-01-19T14:22:00.000Z",
    profileCompleteness: 88,
    projects: 8,
    performance: { rating: 4.6, reviews: 12 },
  },
  {
    id: 3,
    firstName: "Carol",
    lastName: "Davis",
    email: "carol.davis@example.com",
    age: 28,
    department: "Marketing",
    joinDate: "2023-02-10",
    skills: ["Content Strategy", "SEO", "Analytics", "Social Media", "Email Marketing"],
    isActive: true,
    lastLogin: "2024-01-21T09:15:00.000Z",
    profileCompleteness: 92,
    projects: 15,
    performance: { rating: 4.9, reviews: 18 },
  },
  {
    id: 4,
    firstName: "David",
    lastName: "Wilson",
    email: "david.w@example.com",
    age: 32,
    department: "Engineering",
    joinDate: "2022-11-05",
    skills: ["Python", "Machine Learning", "Data Analysis", "TensorFlow", "Docker"],
    isActive: true,
    lastLogin: "2024-01-20T16:45:00.000Z",
    profileCompleteness: 97,
    projects: 20,
    performance: { rating: 4.7, reviews: 22 },
  },
  {
    id: 5,
    firstName: "Eva",
    lastName: "Brown",
    email: "eva.brown@example.com",
    age: 26,
    department: "Product",
    joinDate: "2023-04-18",
    skills: ["Product Management", "Agile", "User Research", "Roadmapping", "Analytics"],
    isActive: true,
    lastLogin: "2024-01-21T11:30:00.000Z",
    profileCompleteness: 90,
    projects: 10,
    performance: { rating: 4.5, reviews: 14 },
  },
]

const dataDir = path.join(__dirname, "../data")
const filePath = path.join(dataDir, "users.json")
const backupDir = path.join(dataDir, "backups")

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
  console.log("📁 Created data directory")
}

if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir, { recursive: true })
  console.log("📁 Created backup directory")
}

console.log("🚀 Starting enhanced user data generation...")
console.log("🔍 Validating user data structure...")

const validateUserData = (users) => {
  const requiredFields = ["id", "firstName", "lastName", "email", "age", "department", "skills"]
  const errors = []

  for (const user of users) {
    // Check required fields
    for (const field of requiredFields) {
      if (!user[field]) {
        errors.push(`Missing required field: ${field} for user ${user.firstName || "Unknown"}`)
      }
    }

    // Enhanced email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (user.email && !emailRegex.test(user.email)) {
      errors.push(`Invalid email format: ${user.email}`)
    }

    // Enhanced age validation
    if (user.age && (user.age < 16 || user.age > 100)) {
      errors.push(`Invalid age: ${user.age} for user ${user.firstName}`)
    }

    // Validate skills array
    if (user.skills && (!Array.isArray(user.skills) || user.skills.length === 0)) {
      errors.push(`Skills must be a non-empty array for user ${user.firstName}`)
    }

    // Validate performance rating
    if (user.performance && (user.performance.rating < 1 || user.performance.rating > 5)) {
      errors.push(`Performance rating must be between 1-5 for user ${user.firstName}`)
    }
  }

  if (errors.length > 0) {
    throw new Error(`Validation failed:\n${errors.join("\n")}`)
  }

  console.log("✅ Enhanced data validation successful")
  return true
}

const startTime = process.hrtime.bigint()

try {
  validateUserData(users)
} catch (error) {
  console.error("❌ Data validation failed:", error.message)
  process.exit(1)
}

const writeUserData = () => {
  const metadata = {
    generatedAt: new Date().toISOString(),
    version: "2.0.0",
    totalUsers: users.length,
    checksum: crypto.createHash("md5").update(JSON.stringify(users)).digest("hex"),
    generator: "Enhanced generateData.js",
  }

  const dataWithMetadata = {
    metadata,
    users,
  }

  fs.writeFile(filePath, JSON.stringify(dataWithMetadata, null, 2), (err) => {
    if (err) {
      console.error("❌ Error writing file:", err.message)
      process.exit(1)
    }

    const endTime = process.hrtime.bigint()
    const executionTime = Number(endTime - startTime) / 1000000 // Convert to milliseconds

    console.log("✅ Enhanced user data written to users.json")
    console.log(`📊 Generated ${users.length} users with comprehensive profiles`)
    console.log(`🔒 Data validation: All fields verified with enhanced checks`)
    console.log(`📍 File location: ${filePath}`)

    const stats = fs.statSync(filePath)
    const fileSizeKB = (stats.size / 1024).toFixed(2)
    console.log(`📈 File size: ${fileSizeKB}KB | Records: ${users.length} | Execution: ${executionTime.toFixed(2)}ms`)

    console.log("\n--- Enhanced Data Analytics ---")
    console.log(`Total Users: ${users.length}`)
    console.log(`Departments: ${[...new Set(users.map((u) => u.department))].join(", ")}`)
    console.log(`Age Range: ${Math.min(...users.map((u) => u.age))} - ${Math.max(...users.map((u) => u.age))}`)
    console.log(`Average Age: ${(users.reduce((sum, u) => sum + u.age, 0) / users.length).toFixed(1)} years`)
    console.log(`Total Skills: ${[...new Set(users.flatMap((u) => u.skills))].length} unique skills`)
    console.log(`Average Projects: ${(users.reduce((sum, u) => sum + u.projects, 0) / users.length).toFixed(1)}`)
    console.log(
      `Average Performance: ${(users.reduce((sum, u) => sum + u.performance.rating, 0) / users.length).toFixed(2)}/5.0`,
    )
    console.log(`Active Users: ${users.filter((u) => u.isActive).length}/${users.length}`)
    console.log(`Data Checksum: ${metadata.checksum}`)

    console.log("🎯 Enhanced execution completed successfully")
  })
}

writeUserData()
