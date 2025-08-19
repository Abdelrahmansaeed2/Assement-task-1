// File handling utilities for the backend assessment
// Enhanced error handling and file operations

const fs = require("fs")
const path = require("path")

/**
 * Safely reads JSON file with error handling
 * @param {string} filePath - Path to the JSON file
 * @param {Function} callback - Callback function (err, data)
 */
function readJSONFile(filePath, callback) {
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      return callback(err, null)
    }

    try {
      const jsonData = JSON.parse(data)
      callback(null, jsonData)
    } catch (parseErr) {
      callback(new Error(`JSON parsing error: ${parseErr.message}`), null)
    }
  })
}

/**
 * Safely writes JSON file with error handling
 * @param {string} filePath - Path to the JSON file
 * @param {Object} data - Data to write
 * @param {Function} callback - Callback function (err)
 */
function writeJSONFile(filePath, data, callback) {
  try {
    const jsonString = JSON.stringify(data, null, 2)

    // Ensure directory exists
    const dir = path.dirname(filePath)
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }

    fs.writeFile(filePath, jsonString, callback)
  } catch (err) {
    callback(new Error(`JSON stringification error: ${err.message}`))
  }
}

/**
 * Checks if file exists
 * @param {string} filePath - Path to check
 * @returns {boolean} - True if file exists
 */
function fileExists(filePath) {
  return fs.existsSync(filePath)
}

/**
 * Creates backup of existing file
 * @param {string} filePath - Original file path
 * @param {Function} callback - Callback function (err, backupPath)
 */
function createBackup(filePath, callback) {
  if (!fileExists(filePath)) {
    return callback(new Error("Original file does not exist"), null)
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-")
  const backupPath = `${filePath}.backup.${timestamp}`

  fs.copyFile(filePath, backupPath, (err) => {
    if (err) {
      callback(err, null)
    } else {
      callback(null, backupPath)
    }
  })
}

module.exports = {
  readJSONFile,
  writeJSONFile,
  fileExists,
  createBackup,
}
