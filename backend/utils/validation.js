// Utility functions for data validation
// Enhanced functionality for the backend assessment

/**
 * Validates user data structure
 * @param {Object} user - User object to validate
 * @returns {Object} - Validation result with isValid and errors
 */
function validateUser(user) {
  const errors = []

  // Required fields validation
  const requiredFields = ["firstName", "lastName", "email", "age"]
  requiredFields.forEach((field) => {
    if (!user[field]) {
      errors.push(`${field} is required`)
    }
  })

  // Email format validation
  if (user.email && !isValidEmail(user.email)) {
    errors.push("Invalid email format")
  }

  // Age validation
  if (user.age && (typeof user.age !== "number" || user.age < 0 || user.age > 150)) {
    errors.push("Age must be a valid number between 0 and 150")
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

/**
 * Validates email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email format
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Generates unique ID based on existing users
 * @param {Array} users - Array of existing users
 * @returns {number} - New unique ID
 */
function generateUniqueId(users) {
  if (!Array.isArray(users) || users.length === 0) {
    return 1
  }
  return Math.max(...users.map((u) => u.id || 0)) + 1
}

module.exports = {
  validateUser,
  isValidEmail,
  generateUniqueId,
}
