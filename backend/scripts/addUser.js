// Node.js script for adding a new user to existing data
// Week 1 Backend Assessment - JSON Data Handling - Enhanced Version

const fs = require("fs")
const path = require("path")
const crypto = require("crypto")

const filePath = path.join(__dirname, "../data/users.json")
const backupDir = path.join(__dirname, "../data/backups")

const newUser = {
  id: null, // Will be set dynamically
  firstName: "Frank",
  lastName: "Miller",
  email: "frank.miller@example.com",
  age: 29,
  department: "Sales",
  joinDate: new Date().toISOString().split("T")[0],
  skills: ["Sales Strategy", "CRM", "Customer Relations", "Negotiation", "Lead Generation"],
  isActive: true,
  lastLogin: new Date().toISOString(),
  profileCompleteness: 85,
  projects: 6,
  performance: { rating: 4.3, reviews: 8 },
}

console.log("🚀 Starting enhanced add user process...")
console.log("🔍 Performing comprehensive validation checks...")

const validateNewUser = (user) => {
  const errors = []

  // Required fields validation
  const requiredFields = ["firstName", "lastName", "email", "age", "department", "skills"]
  requiredFields.forEach((field) => {
    if (!user[field]) {
      errors.push(`Missing required field: ${field}`)
    }
  })

  // Email validation
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  if (user.email && !emailRegex.test(user.email)) {
    errors.push(`Invalid email format: ${user.email}`)
  }

  // Age validation
  if (user.age && (user.age < 16 || user.age > 100)) {
    errors.push(`Invalid age: ${user.age}. Must be between 16-100`)
  }

  // Skills validation
  if (user.skills && (!Array.isArray(user.skills) || user.skills.length === 0)) {
    errors.push("Skills must be a non-empty array")
  }

  // Performance validation
  if (user.performance && (user.performance.rating < 1 || user.performance.rating > 5)) {
    errors.push("Performance rating must be between 1-5")
  }

  if (errors.length > 0) {
    throw new Error(`Validation failed:\n${errors.join("\n")}`)
  }

  return true
}

const createBackup = (data) => {
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true })
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-")
  const backupPath = path.join(backupDir, `users_backup_${timestamp}.json`)

  fs.writeFileSync(backupPath, JSON.stringify(data, null, 2))
  console.log(`💾 Backup created: ${backupPath}`)
  return backupPath
}

const startTime = process.hrtime.bigint()

try {
  validateNewUser(newUser)
  console.log("✅ New user validation successful")
} catch (error) {
  console.error("❌ User validation failed:", error.message)
  process.exit(1)
}

fs.readFile(filePath, "utf8", (err, data) => {
  if (err) {
    if (err.code === "ENOENT") {
      console.error("❌ users.json not found. Please run generateData.js first.")
      console.log("💡 Tip: Run 'npm run generate' to create the initial data file")
    } else {
      console.error("❌ Error reading file:", err.message)
    }
    process.exit(1)
  }

  try {
    const jsonData = JSON.parse(data)

    let users, metadata
    if (jsonData.metadata && jsonData.users) {
      users = jsonData.users
      metadata = jsonData.metadata
    } else if (Array.isArray(jsonData)) {
      users = jsonData
      metadata = null
    } else {
      throw new Error("Invalid data format in users.json")
    }

    if (!Array.isArray(users)) {
      console.error("❌ Invalid data format in users.json")
      process.exit(1)
    }

    const emailExists = users.some((user) => user.email.toLowerCase() === newUser.email.toLowerCase())
    if (emailExists) {
      console.error(`❌ User with email ${newUser.email} already exists.`)
      console.log("💡 Tip: Use a different email address or update the existing user")
      process.exit(1)
    }

    // Check for name duplicates (warning only)
    const nameExists = users.some(
      (user) =>
        user.firstName.toLowerCase() === newUser.firstName.toLowerCase() &&
        user.lastName.toLowerCase() === newUser.lastName.toLowerCase(),
    )
    if (nameExists) {
      console.log(`⚠️  Warning: A user with name ${newUser.firstName} ${newUser.lastName} already exists`)
    }

    console.log("✅ No duplicate email found")

    createBackup(jsonData)

    // Set dynamic ID
    const maxId = users.length > 0 ? Math.max(...users.map((u) => u.id)) : 0
    newUser.id = maxId + 1

    console.log(`➕ Adding new user: ${newUser.firstName} ${newUser.lastName} (${newUser.email})`)
    console.log(`🆔 Assigned ID: ${newUser.id}`)

    users.push(newUser)

    const updatedData = metadata
      ? {
          metadata: {
            ...metadata,
            lastModified: new Date().toISOString(),
            totalUsers: users.length,
            checksum: crypto.createHash("md5").update(JSON.stringify(users)).digest("hex"),
            version: metadata.version || "2.0.0",
          },
          users,
        }
      : users

    fs.writeFile(filePath, JSON.stringify(updatedData, null, 2), (writeErr) => {
      if (writeErr) {
        console.error("❌ Error writing updated data:", writeErr.message)
        process.exit(1)
      }

      const endTime = process.hrtime.bigint()
      const executionTime = Number(endTime - startTime) / 1000000

      console.log("✅ New user added successfully")
      console.log(`📝 Updated users.json with enhanced user data`)
      console.log(`👤 Added: ${newUser.firstName} ${newUser.lastName} (ID: ${newUser.id})`)
      console.log(`📊 Total users: ${users.length}`)
      console.log(`⏱️  Execution time: ${executionTime.toFixed(2)}ms`)

      console.log("\n--- New User Profile ---")
      console.log("=" * 40)
      console.log(`Name: ${newUser.firstName} ${newUser.lastName}`)
      console.log(`Email: ${newUser.email}`)
      console.log(`Age: ${newUser.age} years`)
      console.log(`Department: ${newUser.department}`)
      console.log(`Skills: ${newUser.skills.join(", ")}`)
      console.log(`Join Date: ${newUser.joinDate}`)
      console.log(`Profile Completeness: ${newUser.profileCompleteness}%`)
      console.log(`Projects: ${newUser.projects}`)
      console.log(`Performance: ${newUser.performance.rating}/5.0 (${newUser.performance.reviews} reviews)`)
      console.log(`Status: ${newUser.isActive ? "Active" : "Inactive"}`)

      console.log("\n--- Updated Statistics ---")
      const departments = [...new Set(users.map((u) => u.department))]
      const avgAge = (users.reduce((sum, u) => sum + u.age, 0) / users.length).toFixed(1)
      const totalSkills = [...new Set(users.flatMap((u) => u.skills))].length

      console.log(`Total Users: ${users.length}`)
      console.log(`Departments: ${departments.length} (${departments.join(", ")})`)
      console.log(`Average Age: ${avgAge} years`)
      console.log(`Total Unique Skills: ${totalSkills}`)
      console.log(`Active Users: ${users.filter((u) => u.isActive).length}/${users.length}`)

      console.log("🎯 Enhanced user addition completed successfully")
    })
  } catch (parseErr) {
    console.error("❌ Error parsing JSON:", parseErr.message)
    console.error("The file may be corrupted. Try running generateData.js again.")
    console.log("💡 Tip: Run 'npm run generate' to recreate the data file")
    process.exit(1)
  }
})
