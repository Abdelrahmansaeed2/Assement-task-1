// Node.js script for reading and displaying user data
// Week 1 Backend Assessment - JSON Data Handling - Enhanced Version

const fs = require("fs")
const path = require("path")

const filePath = path.join(__dirname, "../data/users.json")

console.log("🚀 Starting enhanced user data reading process...")

const startTime = process.hrtime.bigint()

fs.readFile(filePath, "utf8", (err, data) => {
  if (err) {
    if (err.code === "ENOENT") {
      console.error("❌ File not found. Please run generateData.js first.")
      console.log("💡 Tip: Run 'npm run generate' to create sample data")
    } else {
      console.error("❌ Error reading file:", err.message)
    }
    process.exit(1)
  }

  try {
    const parseStart = process.hrtime.bigint()
    const jsonData = JSON.parse(data)
    const parseTime = Number(process.hrtime.bigint() - parseStart) / 1000000

    let users, metadata
    if (jsonData.metadata && jsonData.users) {
      // New enhanced format
      users = jsonData.users
      metadata = jsonData.metadata
      console.log(`📊 Enhanced data format detected (v${metadata.version})`)
    } else if (Array.isArray(jsonData)) {
      // Legacy format
      users = jsonData
      metadata = null
      console.log("📊 Legacy data format detected")
    } else {
      throw new Error("Invalid data format")
    }

    if (!Array.isArray(users) || users.length === 0) {
      console.log("⚠️  No users found in the data file.")
      return
    }

    const totalTime = Number(process.hrtime.bigint() - startTime) / 1000000

    console.log(
      `📊 Total users loaded: ${users.length} | Parse time: ${parseTime.toFixed(2)}ms | Total time: ${totalTime.toFixed(2)}ms`,
    )

    if (metadata) {
      console.log(`🔍 Data generated: ${new Date(metadata.generatedAt).toLocaleString()}`)
      console.log(`🔐 Checksum: ${metadata.checksum}`)
    }

    console.log("\n--- Enhanced User Directory ---")
    console.log("=" * 60)

    users.forEach((user, index) => {
      console.log(`\n${index + 1}. ${user.firstName} ${user.lastName} ${user.isActive ? "🟢" : "🔴"}`)
      console.log(`   📧 Email: ${user.email}`)
      console.log(`   🎂 Age: ${user.age} years`)
      console.log(`   🏢 Department: ${user.department}`)
      console.log(`   📅 Join Date: ${user.joinDate}`)
      console.log(`   🛠️  Skills: ${user.skills.join(", ")}`)

      if (user.projects !== undefined) {
        console.log(`   📁 Projects: ${user.projects}`)
      }

      if (user.performance) {
        console.log(`   ⭐ Performance: ${user.performance.rating}/5.0 (${user.performance.reviews} reviews)`)
      }

      if (user.profileCompleteness) {
        console.log(`   📊 Profile: ${user.profileCompleteness}% complete`)
      }

      if (user.lastLogin) {
        const lastLogin = new Date(user.lastLogin)
        const daysSince = Math.floor((new Date() - lastLogin) / (1000 * 60 * 60 * 24))
        console.log(`   🕐 Last Login: ${lastLogin.toLocaleDateString()} (${daysSince} days ago)`)
      }
    })

    console.log("\n--- Advanced Analytics Dashboard ---")
    console.log("=" * 60)

    const avgAge = (users.reduce((sum, user) => sum + user.age, 0) / users.length).toFixed(1)
    const departments = [...new Set(users.map((u) => u.department))]
    const allSkills = [...new Set(users.flatMap((u) => u.skills))]
    const activeUsers = users.filter((u) => u.isActive).length

    console.log(`👥 User Statistics:`)
    console.log(`   Total Users: ${users.length}`)
    console.log(`   Active Users: ${activeUsers} (${((activeUsers / users.length) * 100).toFixed(1)}%)`)
    console.log(`   Average Age: ${avgAge} years`)
    console.log(
      `   Age Distribution: ${Math.min(...users.map((u) => u.age))}-${Math.max(...users.map((u) => u.age))} years`,
    )

    console.log(`\n🏢 Department Analysis:`)
    departments.forEach((dept) => {
      const deptUsers = users.filter((u) => u.department === dept)
      const avgDeptAge = (deptUsers.reduce((sum, u) => sum + u.age, 0) / deptUsers.length).toFixed(1)
      console.log(`   ${dept}: ${deptUsers.length} users (avg age: ${avgDeptAge})`)
    })

    console.log(`\n🛠️  Skills Overview:`)
    console.log(`   Total Unique Skills: ${allSkills.length}`)
    console.log(
      `   Average Skills per User: ${(users.reduce((sum, u) => sum + u.skills.length, 0) / users.length).toFixed(1)}`,
    )

    // Top skills analysis
    const skillCount = {}
    users.forEach((user) => {
      user.skills.forEach((skill) => {
        skillCount[skill] = (skillCount[skill] || 0) + 1
      })
    })
    const topSkills = Object.entries(skillCount)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)

    console.log(`   Top 5 Skills:`)
    topSkills.forEach(([skill, count], index) => {
      console.log(`     ${index + 1}. ${skill} (${count} users)`)
    })

    if (users.some((u) => u.projects !== undefined)) {
      const avgProjects = (users.reduce((sum, u) => sum + (u.projects || 0), 0) / users.length).toFixed(1)
      const totalProjects = users.reduce((sum, u) => sum + (u.projects || 0), 0)
      console.log(`\n📁 Project Statistics:`)
      console.log(`   Total Projects: ${totalProjects}`)
      console.log(`   Average Projects per User: ${avgProjects}`)
      console.log(
        `   Most Productive: ${users.reduce((max, u) => (u.projects > max.projects ? u : max)).firstName} ${users.reduce((max, u) => (u.projects > max.projects ? u : max)).lastName} (${Math.max(...users.map((u) => u.projects || 0))} projects)`,
      )
    }

    if (users.some((u) => u.performance)) {
      const avgRating = (users.reduce((sum, u) => sum + (u.performance?.rating || 0), 0) / users.length).toFixed(2)
      const totalReviews = users.reduce((sum, u) => sum + (u.performance?.reviews || 0), 0)
      console.log(`\n⭐ Performance Metrics:`)
      console.log(`   Average Rating: ${avgRating}/5.0`)
      console.log(`   Total Reviews: ${totalReviews}`)
      console.log(
        `   Top Performer: ${users.reduce((max, u) => ((u.performance?.rating || 0) > (max.performance?.rating || 0) ? u : max)).firstName} ${users.reduce((max, u) => ((u.performance?.rating || 0) > (max.performance?.rating || 0) ? u : max)).lastName} (${Math.max(...users.map((u) => u.performance?.rating || 0))}/5.0)`,
      )
    }

    console.log(`\n📊 Data Quality:`)
    if (users.some((u) => u.profileCompleteness)) {
      const avgCompleteness = (users.reduce((sum, u) => sum + (u.profileCompleteness || 0), 0) / users.length).toFixed(
        1,
      )
      console.log(`   Average Profile Completeness: ${avgCompleteness}%`)
    }
    console.log(
      `   Data Integrity: ${users.every((u) => u.email && u.firstName && u.lastName) ? "✅ Excellent" : "⚠️  Issues Found"}`,
    )

    console.log("🎯 Enhanced data reading completed successfully")
  } catch (parseErr) {
    console.error("❌ Error parsing JSON:", parseErr.message)
    console.error("The file may be corrupted. Try running generateData.js again.")
    console.log("💡 Tip: Run 'npm run generate' to recreate the data file")
    process.exit(1)
  }
})
