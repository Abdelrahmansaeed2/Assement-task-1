const fs = require("fs")

// Function to generate a new user ID
function generateNewId(users) {
  if (users.length === 0) return 1
  return Math.max(...users.map((user) => user.id)) + 1
}

// New user to add (you can modify this data)
const newUser = {
  firstName: "Frank",
  lastName: "Miller",
  email: "frank.miller@example.com",
  age: 32,
}

// Read existing user data
fs.readFile("users.json", "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err)
    return
  }

  try {
    // Parse existing users
    const users = JSON.parse(data)

    // Add ID to new user
    newUser.id = generateNewId(users)

    // Add new user to array
    users.push(newUser)

    // Write updated data back to file
    fs.writeFile("users.json", JSON.stringify(users, null, 2), (writeErr) => {
      if (writeErr) {
        console.error("Error writing file:", writeErr)
        return
      }

      console.log("✅ New user successfully added to users.json")
      console.log(`👤 Added: ${newUser.firstName} ${newUser.lastName} (ID: ${newUser.id})`)
      console.log(`📊 Total users: ${users.length}`)
    })
  } catch (parseErr) {
    console.error("Error parsing JSON:", parseErr)
  }
})
