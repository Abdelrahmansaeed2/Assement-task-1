const fs = require("fs")

// Read user data from users.json file
fs.readFile("users.json", "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err)
    return
  }

  try {
    // Parse JSON string to JavaScript array
    const users = JSON.parse(data)

    console.log("--- All Users ---")
    console.log(`Total users: ${users.length}\n`)

    // Display each user's information
    users.forEach((user, index) => {
      console.log(`${index + 1}. Name: ${user.firstName} ${user.lastName}`)
      console.log(`   Email: ${user.email}`)
      console.log(`   Age: ${user.age}`)
      console.log("") // Empty line for readability
    })
  } catch (parseErr) {
    console.error("Error parsing JSON:", parseErr)
  }
})
