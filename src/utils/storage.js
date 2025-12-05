/**
 * LocalStorage Helper Utility for IUG Student Portal
 * This file contains all localStorage operations
 */

// ============================================
// KEYS USED IN LOCALSTORAGE
// ============================================
const STORAGE_KEYS = {
  REGISTERED_USERS: 'registeredUsers',    // Array of all registered users
  CURRENT_USER: 'currentUser',            // Currently logged in user
  REMEMBERED_USER: 'rememberedUser'       // Remembered email for login
};

// ============================================
// USER REGISTRATION FUNCTIONS
// ============================================

/**
 * Save a new user to localStorage
 * @param {Object} userData - The user data to save
 * @returns {Object} - The saved user with generated ID
 */
export function saveUser(userData) {
  const newUser = {
    id: Date.now(),
    ...userData,
    registeredAt: new Date().toISOString()
  };

  const users = getAllUsers();
  users.push(newUser);

  localStorage.setItem(STORAGE_KEYS.REGISTERED_USERS, JSON.stringify(users));

  console.log('✅ User saved to localStorage:', newUser);
  return newUser;
}

/**
 * Get all registered users from localStorage
 * @returns {Array} - Array of all registered users
 */
export function getAllUsers() {
  const users = localStorage.getItem(STORAGE_KEYS.REGISTERED_USERS);
  return users ? JSON.parse(users) : [];
}

/**
 * Find a user by email
 * @param {string} email - The email to search for
 * @returns {Object|null} - The user object or null
 */
export function findUserByEmail(email) {
  const users = getAllUsers();
  return users.find(user => user.email.toLowerCase() === email.toLowerCase()) || null;
}

/**
 * Find a user by student ID
 * @param {string} studentId - The student ID to search for
 * @returns {Object|null} - The user object or null
 */
export function findUserByStudentId(studentId) {
  const users = getAllUsers();
  return users.find(user => user.studentId.toLowerCase() === studentId.toLowerCase()) || null;
}

/**
 * Find a user by email OR student ID
 * @param {string} identifier - Email or Student ID
 * @returns {Object|null} - The user object or null
 */
export function findUser(identifier) {
  const users = getAllUsers();
  const input = identifier.toLowerCase();

  return users.find(user =>
    user.email.toLowerCase() === input ||
    user.studentId.toLowerCase() === input
  ) || null;
}

/**
 * Check if email already exists
 * @param {string} email - The email to check
 * @returns {boolean}
 */
export function isEmailExists(email) {
  return findUserByEmail(email) !== null;
}

/**
 * Check if student ID already exists
 * @param {string} studentId - The student ID to check
 * @returns {boolean}
 */
export function isStudentIdExists(studentId) {
  return findUserByStudentId(studentId) !== null;
}

/**
 * Update user data
 * @param {number} userId - The user ID to update
 * @param {Object} updatedData - The data to update
 * @returns {Object|null} - Updated user or null if not found
 */
export function updateUser(userId, updatedData) {
  const users = getAllUsers();
  const userIndex = users.findIndex(user => user.id === userId);

  if (userIndex === -1) return null;

  users[userIndex] = { ...users[userIndex], ...updatedData };
  localStorage.setItem(STORAGE_KEYS.REGISTERED_USERS, JSON.stringify(users));

  return users[userIndex];
}

/**
 * Delete a user
 * @param {number} userId - The user ID to delete
 * @returns {boolean} - True if deleted, false if not found
 */
export function deleteUser(userId) {
  const users = getAllUsers();
  const filteredUsers = users.filter(user => user.id !== userId);

  if (filteredUsers.length === users.length) return false;

  localStorage.setItem(STORAGE_KEYS.REGISTERED_USERS, JSON.stringify(filteredUsers));
  return true;
}

// ============================================
// SESSION / LOGIN FUNCTIONS
// ============================================

/**
 * Login user - store session
 * @param {Object} user - The user object
 * @returns {Object} - Session data
 */
export function loginUser(user) {
  const sessionData = {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    studentId: user.studentId,
    faculty: user.faculty,
    program: user.program,
    academicYear: user.academicYear,
    phone: user.phone,
    gender: user.gender,
    dateOfBirth: user.dateOfBirth,
    loginTime: new Date().toISOString()
  };

  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(sessionData));
  console.log('✅ User logged in:', sessionData);

  return sessionData;
}

/**
 * Get current logged in user
 * @returns {Object|null} - Current user or null
 */
export function getCurrentUser() {
  const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return user ? JSON.parse(user) : null;
}

/**
 * Check if user is logged in
 * @returns {boolean}
 */
export function isLoggedIn() {
  return getCurrentUser() !== null;
}

/**
 * Logout user - clear session
 */
export function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  console.log('✅ User logged out');
}

// ============================================
// REMEMBER ME FUNCTIONS
// ============================================

/**
 * Save remembered user email
 * @param {string} email - The email to remember
 */
export function rememberUser(email) {
  localStorage.setItem(STORAGE_KEYS.REMEMBERED_USER, JSON.stringify({ email }));
}

/**
 * Get remembered user email
 * @returns {string|null} - Remembered email or null
 */
export function getRememberedUser() {
  const data = localStorage.getItem(STORAGE_KEYS.REMEMBERED_USER);
  return data ? JSON.parse(data).email : null;
}

/**
 * Clear remembered user
 */
export function clearRememberedUser() {
  localStorage.removeItem(STORAGE_KEYS.REMEMBERED_USER);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Clear all app data from localStorage
 */
export function clearAllData() {
  localStorage.removeItem(STORAGE_KEYS.REGISTERED_USERS);
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  localStorage.removeItem(STORAGE_KEYS.REMEMBERED_USER);
  console.log('✅ All data cleared from localStorage');
}

/**
 * Get storage statistics
 * @returns {Object} - Stats about stored data
 */
export function getStorageStats() {
  const users = getAllUsers();
  const currentUser = getCurrentUser();

  return {
    totalUsers: users.length,
    isLoggedIn: currentUser !== null,
    currentUserEmail: currentUser?.email || null,
    storageUsed: new Blob([JSON.stringify(localStorage)]).size + ' bytes'
  };
}

/**
 * Export all data (for backup)
 * @returns {Object} - All stored data
 */
export function exportData() {
  return {
    registeredUsers: getAllUsers(),
    currentUser: getCurrentUser(),
    rememberedUser: getRememberedUser(),
    exportedAt: new Date().toISOString()
  };
}

/**
 * Import data (restore from backup)
 * @param {Object} data - The data to import
 */
export function importData(data) {
  if (data.registeredUsers) {
    localStorage.setItem(STORAGE_KEYS.REGISTERED_USERS, JSON.stringify(data.registeredUsers));
  }
  console.log('✅ Data imported successfully');
}

// Default export with all functions
export default {
  saveUser,
  getAllUsers,
  findUser,
  findUserByEmail,
  findUserByStudentId,
  isEmailExists,
  isStudentIdExists,
  updateUser,
  deleteUser,
  loginUser,
  getCurrentUser,
  isLoggedIn,
  logoutUser,
  rememberUser,
  getRememberedUser,
  clearRememberedUser,
  clearAllData,
  getStorageStats,
  exportData,
  importData
};
