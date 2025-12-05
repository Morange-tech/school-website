<template>
  <div class="dashboard-container">
    <!-- Header -->
    <header class="header">
      <div class="header-left">
        <span class="logo">🎓</span>
        <h1>IUG Student Portal</h1>
      </div>
      <div class="header-right">
        <div class="user-info">
          <div class="user-avatar">
            {{ user.firstName?.charAt(0) }}{{ user.lastName?.charAt(0) }}
          </div>
          <span class="user-name">{{ user.firstName }} {{ user.lastName }}</span>
        </div>
        <button class="logout-btn" @click="showLogoutModal = true">
          🚪 Logout
        </button>
      </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
      <div class="profile-card">
        <!-- Card Header -->
        <div class="card-header">
          <h2>👤 My Profile</h2>
          <button
            v-if="!isEditing"
            class="btn btn-edit"
            @click="startEditing"
          >
            ✏️ Edit
          </button>
          <div v-else class="header-actions">
            <button class="btn btn-cancel" @click="cancelEditing">
              Cancel
            </button>
            <button class="btn btn-save" @click="saveProfile" :disabled="isSaving">
              {{ isSaving ? 'Saving...' : '💾 Save' }}
            </button>
          </div>
        </div>

        <!-- Success Message -->
        <div class="alert alert-success" v-if="showSuccess">
          ✅ Profile updated successfully!
        </div>

        <!-- Error Message -->
        <div class="alert alert-error" v-if="errorMessage">
          ⚠️ {{ errorMessage }}
        </div>

        <!-- Profile Form -->
        <div class="profile-form">
          <!-- Personal Information -->
          <div class="section">
            <h3>📋 Personal Information</h3>

            <div class="form-row">
              <div class="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  v-model="editForm.firstName"
                  :disabled="!isEditing"
                  :class="{ 'editable': isEditing, 'error': errors.firstName }"
                >
                <span class="error-msg" v-if="errors.firstName">{{ errors.firstName }}</span>
              </div>
              <div class="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  v-model="editForm.lastName"
                  :disabled="!isEditing"
                  :class="{ 'editable': isEditing, 'error': errors.lastName }"
                >
                <span class="error-msg" v-if="errors.lastName">{{ errors.lastName }}</span>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  v-model="editForm.email"
                  :disabled="!isEditing"
                  :class="{ 'editable': isEditing, 'error': errors.email }"
                >
                <span class="error-msg" v-if="errors.email">{{ errors.email }}</span>
              </div>
              <div class="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  v-model="editForm.phone"
                  :disabled="!isEditing"
                  :class="{ 'editable': isEditing, 'error': errors.phone }"
                >
                <span class="error-msg" v-if="errors.phone">{{ errors.phone }}</span>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Date of Birth</label>
                <input
                  type="date"
                  v-model="editForm.dateOfBirth"
                  :disabled="!isEditing"
                  :class="{ 'editable': isEditing }"
                >
              </div>
              <div class="form-group">
                <label>Gender</label>
                <select
                  v-model="editForm.gender"
                  :disabled="!isEditing"
                  :class="{ 'editable': isEditing }"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Academic Information -->
          <div class="section">
            <h3>🎓 Academic Information</h3>

            <div class="form-row">
              <div class="form-group">
                <label>Student ID</label>
                <input
                  type="text"
                  v-model="editForm.studentId"
                  disabled
                  class="readonly"
                >
                <span class="hint">Cannot be changed</span>
              </div>
              <div class="form-group">
                <label>Academic Year</label>
                <select
                  v-model="editForm.academicYear"
                  :disabled="!isEditing"
                  :class="{ 'editable': isEditing }"
                >
                  <option value="1">First Year</option>
                  <option value="2">Second Year</option>
                  <option value="3">Third Year</option>
                  <option value="4">Fourth Year</option>
                  <option value="5">Fifth Year</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Faculty</label>
                <select
                  v-model="editForm.faculty"
                  :disabled="!isEditing"
                  :class="{ 'editable': isEditing }"
                >
                  <option value="Engineering">Faculty of Engineering</option>
                  <option value="Information Technology">Faculty of Information Technology</option>
                  <option value="Science">Faculty of Science</option>
                  <option value="Medicine">Faculty of Medicine</option>
                  <option value="Commerce">Faculty of Commerce</option>
                  <option value="Arts">Faculty of Arts</option>
                  <option value="Education">Faculty of Education</option>
                  <option value="Law">Faculty of Law</option>
                  <option value="Nursing">Faculty of Nursing</option>
                </select>
              </div>
              <div class="form-group">
                <label>Program / Major</label>
                <input
                  type="text"
                  v-model="editForm.program"
                  :disabled="!isEditing"
                  :class="{ 'editable': isEditing, 'error': errors.program }"
                >
                <span class="error-msg" v-if="errors.program">{{ errors.program }}</span>
              </div>
            </div>
          </div>

          <!-- Change Password (Only visible when editing) -->
          <div class="section" v-if="isEditing">
            <h3>🔐 Change Password <span class="optional">(Optional)</span></h3>

            <div class="form-row">
              <div class="form-group">
                <label>Current Password</label>
                <div class="password-wrapper">
                  <input
                    :type="showCurrentPass ? 'text' : 'password'"
                    v-model="passwordForm.currentPassword"
                    placeholder="Enter current password"
                    :class="{ 'error': errors.currentPassword }"
                  >
                  <button type="button" class="eye-btn" @click="showCurrentPass = !showCurrentPass">
                    {{ showCurrentPass ? '👁️' : '👁️‍🗨️' }}
                  </button>
                </div>
                <span class="error-msg" v-if="errors.currentPassword">{{ errors.currentPassword }}</span>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>New Password</label>
                <div class="password-wrapper">
                  <input
                    :type="showNewPass ? 'text' : 'password'"
                    v-model="passwordForm.newPassword"
                    placeholder="Enter new password"
                    :class="{ 'error': errors.newPassword }"
                  >
                  <button type="button" class="eye-btn" @click="showNewPass = !showNewPass">
                    {{ showNewPass ? '👁️' : '👁️‍🗨️' }}
                  </button>
                </div>
                <span class="error-msg" v-if="errors.newPassword">{{ errors.newPassword }}</span>
              </div>
              <div class="form-group">
                <label>Confirm New Password</label>
                <div class="password-wrapper">
                  <input
                    :type="showConfirmPass ? 'text' : 'password'"
                    v-model="passwordForm.confirmPassword"
                    placeholder="Confirm new password"
                    :class="{ 'error': errors.confirmPassword }"
                  >
                  <button type="button" class="eye-btn" @click="showConfirmPass = !showConfirmPass">
                    {{ showConfirmPass ? '👁️' : '👁️‍🗨️' }}
                  </button>
                </div>
                <span class="error-msg" v-if="errors.confirmPassword">{{ errors.confirmPassword }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Logout Modal -->
    <div class="modal-overlay" v-if="showLogoutModal" @click.self="showLogoutModal = false">
      <div class="modal">
        <div class="modal-icon">🚪</div>
        <h3>Logout</h3>
        <p>Are you sure you want to logout?</p>
        <div class="modal-buttons">
          <button class="btn btn-cancel" @click="showLogoutModal = false">Cancel</button>
          <button class="btn btn-logout" @click="logout">Yes, Logout</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import storage from '@/utils/storage.js';

export default {
  name: 'DashboardView',
  data() {
    return {
      user: {},
      isEditing: false,
      isSaving: false,
      showSuccess: false,
      errorMessage: '',
      showLogoutModal: false,

      // Password visibility
      showCurrentPass: false,
      showNewPass: false,
      showConfirmPass: false,

      // Edit form
      editForm: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: '',
        studentId: '',
        faculty: '',
        program: '',
        academicYear: ''
      },

      // Password form
      passwordForm: {
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      },

      errors: {}
    }
  },
  mounted() {
    this.loadUser();
  },
  methods: {
    // Load user data
    loadUser() {
      const userData = storage.getCurrentUser();
      if (userData) {
        this.user = userData;
        this.initForm();
      } else {
        this.$router.push('/login');
      }
    },

    // Initialize form with user data
    initForm() {
      this.editForm = {
        firstName: this.user.firstName || '',
        lastName: this.user.lastName || '',
        email: this.user.email || '',
        phone: this.user.phone || '',
        dateOfBirth: this.user.dateOfBirth || '',
        gender: this.user.gender || '',
        studentId: this.user.studentId || '',
        faculty: this.user.faculty || '',
        program: this.user.program || '',
        academicYear: this.user.academicYear || ''
      };
    },

    // Start editing
    startEditing() {
      this.isEditing = true;
      this.errors = {};
      this.errorMessage = '';
      this.showSuccess = false;
    },

    // Cancel editing
    cancelEditing() {
      this.isEditing = false;
      this.initForm();
      this.resetPasswordForm();
      this.errors = {};
      this.errorMessage = '';
    },

    // Reset password form
    resetPasswordForm() {
      this.passwordForm = {
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      };
      this.showCurrentPass = false;
      this.showNewPass = false;
      this.showConfirmPass = false;
    },

    // Validate form
    validate() {
      this.errors = {};

      if (!this.editForm.firstName.trim()) {
        this.errors.firstName = 'Required';
      }
      if (!this.editForm.lastName.trim()) {
        this.errors.lastName = 'Required';
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!this.editForm.email.trim()) {
        this.errors.email = 'Required';
      } else if (!emailRegex.test(this.editForm.email)) {
        this.errors.email = 'Invalid email';
      } else if (this.editForm.email !== this.user.email) {
        const users = storage.getAllUsers();
        const exists = users.some(u =>
          u.email.toLowerCase() === this.editForm.email.toLowerCase() &&
          u.id !== this.user.id
        );
        if (exists) {
          this.errors.email = 'Email already in use';
        }
      }

      if (!this.editForm.phone.trim()) {
        this.errors.phone = 'Required';
      }

      if (!this.editForm.program.trim()) {
        this.errors.program = 'Required';
      }

      // Password validation (only if user wants to change password)
      if (this.passwordForm.currentPassword || this.passwordForm.newPassword || this.passwordForm.confirmPassword) {
        if (!this.passwordForm.currentPassword) {
          this.errors.currentPassword = 'Enter current password';
        } else {
          const users = storage.getAllUsers();
          const currentUser = users.find(u => u.id === this.user.id);
          if (currentUser && currentUser.password !== this.passwordForm.currentPassword) {
            this.errors.currentPassword = 'Incorrect password';
          }
        }

        if (!this.passwordForm.newPassword) {
          this.errors.newPassword = 'Enter new password';
        } else if (this.passwordForm.newPassword.length < 8) {
          this.errors.newPassword = 'Minimum 8 characters';
        }

        if (!this.passwordForm.confirmPassword) {
          this.errors.confirmPassword = 'Confirm password';
        } else if (this.passwordForm.newPassword !== this.passwordForm.confirmPassword) {
          this.errors.confirmPassword = 'Passwords do not match';
        }
      }

      return Object.keys(this.errors).length === 0;
    },

    // Save profile
    saveProfile() {
      if (!this.validate()) {
        this.errorMessage = 'Please fix the errors';
        return;
      }

      this.isSaving = true;
      this.errorMessage = '';

      setTimeout(() => {
        try {
          // Get all users
          const users = storage.getAllUsers();
          const index = users.findIndex(u => u.id === this.user.id);

          if (index === -1) {
            throw new Error('User not found');
          }

          // Update user
          users[index] = {
            ...users[index],
            firstName: this.editForm.firstName,
            lastName: this.editForm.lastName,
            email: this.editForm.email,
            phone: this.editForm.phone,
            dateOfBirth: this.editForm.dateOfBirth,
            gender: this.editForm.gender,
            faculty: this.editForm.faculty,
            program: this.editForm.program,
            academicYear: this.editForm.academicYear
          };

          // Update password if changed
          if (this.passwordForm.newPassword) {
            users[index].password = this.passwordForm.newPassword;
          }

          // Save to localStorage
          localStorage.setItem('registeredUsers', JSON.stringify(users));

          // Update current session
          const session = {
            ...this.user,
            firstName: this.editForm.firstName,
            lastName: this.editForm.lastName,
            email: this.editForm.email,
            phone: this.editForm.phone,
            dateOfBirth: this.editForm.dateOfBirth,
            gender: this.editForm.gender,
            faculty: this.editForm.faculty,
            program: this.editForm.program,
            academicYear: this.editForm.academicYear
          };
          localStorage.setItem('currentUser', JSON.stringify(session));

          // Update local state
          this.user = session;
          this.isEditing = false;
          this.resetPasswordForm();
          this.showSuccess = true;

          setTimeout(() => {
            this.showSuccess = false;
          }, 3000);

        } catch (error) {
          this.errorMessage = 'Failed to save. Try again.';
        }

        this.isSaving = false;
      }, 800);
    },

    // Logout
    logout() {
      storage.logoutUser();
      this.$router.push('/login');
    }
  }
}
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.dashboard-container {
  min-height: 100vh;
  background: #f5f7fa;
}

/* Header */
.header {
  background: linear-gradient(135deg, #1e5128 0%, #4e9f3d 100%);
  padding: 15px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo {
  font-size: 32px;
}

.header-left h1 {
  font-size: 20px;
  font-weight: 600;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-avatar {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
}

.user-name {
  font-size: 14px;
}

.logout-btn {
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.logout-btn:hover {
  background: rgba(239, 68, 68, 0.9);
  border-color: transparent;
}

/* Main Content */
.main-content {
  padding: 30px;
  max-width: 900px;
  margin: 0 auto;
}

/* Profile Card */
.profile-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.card-header {
  padding: 20px 25px;
  background: #f8f9fa;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h2 {
  font-size: 20px;
  color: #1e5128;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 10px;
}

/* Alerts */
.alert {
  margin: 20px 25px 0;
  padding: 12px 18px;
  border-radius: 8px;
  font-size: 14px;
}

.alert-success {
  background: #e8f5e9;
  color: #2e7d32;
  border: 1px solid #a5d6a7;
}

.alert-error {
  background: #fef2f2;
  color: #dc2626;
  border: 1px solid #fecaca;
}

/* Profile Form */
.profile-form {
  padding: 25px;
}

.section {
  margin-bottom: 30px;
}

.section:last-child {
  margin-bottom: 0;
}

.section h3 {
  font-size: 16px;
  color: #333;
  margin-bottom: 18px;
  padding-bottom: 10px;
  border-bottom: 2px solid #f0f0f0;
}

.optional {
  font-size: 12px;
  color: #888;
  font-weight: normal;
}

.form-row {
  display: flex;
  gap: 20px;
  margin-bottom: 18px;
}

.form-row:last-child {
  margin-bottom: 0;
}

.form-group {
  flex: 1;
}

.form-group label {
  display: block;
  font-size: 13px;
  color: #555;
  margin-bottom: 6px;
  font-weight: 500;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 11px 14px;
  border: 2px solid #e5e5e5;
  border-radius: 8px;
  font-size: 14px;
  background: #f9f9f9;
  color: #333;
  transition: all 0.2s ease;
}

.form-group input:disabled,
.form-group select:disabled {
  background: #f9f9f9;
  color: #555;
}

.form-group input.editable,
.form-group select.editable {
  background: white;
  border-color: #4e9f3d;
}

.form-group input.editable:focus,
.form-group select.editable:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(78, 159, 61, 0.15);
}

.form-group input.readonly {
  background: #f0f0f0;
  color: #999;
}

.form-group input.error,
.form-group select.error {
  border-color: #ef4444;
}

.error-msg {
  color: #ef4444;
  font-size: 12px;
  margin-top: 4px;
}

.hint {
  color: #999;
  font-size: 11px;
  margin-top: 4px;
  font-style: italic;
}

/* Password Input */
.password-wrapper {
  position: relative;
}

.password-wrapper input {
  width: 100%;
  padding-right: 45px;
}

.eye-btn {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  padding: 0;
}

/* Buttons */
.btn {
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
}

.btn-edit {
  background: #1e5128;
  color: white;
}

.btn-edit:hover {
  background: #2d6a3f;
}

.btn-save {
  background: #1e5128;
  color: white;
}

.btn-save:hover:not(:disabled) {
  background: #2d6a3f;
}

.btn-save:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-cancel {
  background: #e5e5e5;
  color: #555;
}

.btn-cancel:hover {
  background: #d5d5d5;
}

.btn-logout {
  background: #ef4444;
  color: white;
}

.btn-logout:hover {
  background: #dc2626;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: white;
  padding: 30px 40px;
  border-radius: 16px;
  text-align: center;
  max-width: 360px;
  width: 90%;
}

.modal-icon {
  font-size: 45px;
  margin-bottom: 15px;
}

.modal h3 {
  margin: 0 0 10px;
  color: #333;
  font-size: 20px;
}

.modal p {
  margin: 0 0 25px;
  color: #666;
  font-size: 14px;
}

.modal-buttons {
  display: flex;
  gap: 12px;
  justify-content: center;
}

/* Responsive */
@media (max-width: 768px) {
  .header {
    padding: 12px 15px;
    flex-direction: column;
    gap: 15px;
  }

  .header-right {
    width: 100%;
    justify-content: space-between;
  }

  .main-content {
    padding: 15px;
  }

  .form-row {
    flex-direction: column;
    gap: 0;
    margin-bottom: 0;
  }

  .form-group {
    margin-bottom: 15px;
  }

  .card-header {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }

  .header-actions {
    width: 100%;
  }

  .header-actions .btn {
    flex: 1;
  }

  .modal-buttons {
    flex-direction: column;
  }

  .modal-buttons .btn {
    width: 100%;
  }
}
</style>
