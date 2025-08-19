const fs = require("fs")

// Sample user data structure with at least 5 users
const users = [
  {
    id: 1,
    firstName: "Alice",
    lastName: "Smith",
    email: "alice.smith@example.com",
    age: 30,
  },
  {
    id: 2,
    firstName: "Bob",
    lastName: "Johnson",
    email: "bob.johnson@example.com",
    age: 24,
  },
  {
    id: 3,
    firstName: "Carol",
    lastName: "Williams",
    email: "carol.williams@example.com",
    age: 28,
  },
  {
    id: 4,
    firstName: "David",
    lastName: "Brown",
    email: "david.brown@example.com",
    age: 35,
  },
  {
    id: 5,
    firstName: "Emma",
    lastName: "Davis",
    email: "emma.davis@example.com",
    age: 26,
  },
]

// Write user data to users.json file
fs.writeFile("users.json", JSON.stringify(users, null, 2), (err) => {
  if (err) {
    console.error("Error writing file:", err)
    return
  }
  console.log("✅ Sample user data successfully written to users.json")
  console.log(`📊 Generated ${users.length} user records`)
})
