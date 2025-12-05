<template>
  <div class="page-container">
    <div class="background-overlay"></div>

    <div class="main-content">
      <!-- Left Side -->
      <div class="welcome-section">
        <div class="welcome-content">
          <div class="university-badge">
            <span class="badge-icon">🎓</span>
          </div>
          <h1>Welcome Back to</h1>
          <h2 class="typing-text">
            <span class="typed-text">{{ displayedText }}</span>
            <span class="cursor" :class="{ 'typing': isTyping }">|</span>
          </h2>
          <div class="divider"></div>
          <p class="tagline">Continue your learning journey</p>

          <div class="login-benefits">
            <div class="benefit-item">
              <span>✅</span> Access your courses
            </div>
            <div class="benefit-item">
              <span>✅</span> View your grades
            </div>
            <div class="benefit-item">
              <span>✅</span> Connect with classmates
            </div>
            <div class="benefit-item">
              <span>✅</span> Submit assignments
            </div>
          </div>
        </div>
      </div>

      <!-- Right Side - Login Form -->
      <div class="form-section">
        <div class="form-card">
          <div class="form-header">
            <div class="avatar">
              <span>👤</span>
            </div>
            <h3>Student Login</h3>
            <p>Enter your credentials to access your account</p>
          </div>

          <!-- Error Alert -->
          <div class="alert alert-error" v-if="loginError">
            <span class="alert-icon">⚠️</span>
            {{ loginError }}
          </div>

          <form @submit.prevent="handleLogin">
            <div class="form-group">
              <label>Email Address or Student ID</label>
              <div class="input-with-icon">
                <span class="input-icon">📧</span>
                <input
                  type="text"
                  v-model="credentials.emailOrId"
                  :class="{ 'error': errors.emailOrId }"
                  placeholder="Enter email or student ID"
                >
              </div>
              <span class="error-msg" v-if="errors.emailOrId">{{ errors.emailOrId }}</span>
            </div>

            <div class="form-group">
              <label>Password</label>
              <div class="input-with-icon">
                <span class="input-icon">🔒</span>
                <input
                  :type="showPassword ? 'text' : 'password'"
                  v-model="credentials.password"
                  :class="{ 'error': errors.password }"
                  placeholder="Enter your password"
                >
                <button type="button" class="toggle-password" @click="showPassword = !showPassword">
                  {{ showPassword ? '👁️' : '👁️‍🗨️' }}
                </button>
              </div>
              <span class="error-msg" v-if="errors.password">{{ errors.password }}</span>
            </div>

            <div class="form-options">
              <label class="remember-me">
                <input type="checkbox" v-model="rememberMe">
                <span>Remember me</span>
              </label>
              <a href="#" class="forgot-password">Forgot Password?</a>
            </div>

            <button type="submit" class="btn btn-login" :disabled="isLoading">
              <span v-if="!isLoading">🔐 Sign In</span>
              <span v-else class="loading">
                <span class="spinner"></span> Signing In...
              </span>
            </button>
          </form>

          <div class="register-link">
            Don't have an account? <router-link to="/">Register Now</router-link>
          </div>

          <!-- Registered Users Info (for demo) -->
          <div class="demo-info" v-if="registeredUsers.length > 0">
            <p class="demo-title">📋 Registered Users (Demo)</p>
            <div class="demo-users">
              <div
                class="demo-user"
                v-for="user in registeredUsers.slice(0, 3)"
                :key="user.id"
                @click="fillCredentials(user)"
              >
                <span class="user-avatar">{{ user.firstName.charAt(0) }}{{ user.lastName.charAt(0) }}</span>
                <div class="user-info">
                  <span class="user-name">{{ user.firstName }} {{ user.lastName }}</span>
                  <span class="user-email">{{ user.email }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import storage from '@/utils/storage.js';

export default {
  name: 'LoginForm',
  data() {
    return {
      // Typing Animation
      universityNames: [
        'Institute University Of Gulf Of Guinea',
        'The Best University in Cameroon'
      ],
      currentTextIndex: 0,
      displayedText: '',
      isTyping: true,
      isDeleting: false,
      typingTimeout: null,

      // Form
      credentials: {
        emailOrId: '',
        password: ''
      },
      errors: {},
      loginError: '',
      showPassword: false,
      rememberMe: false,
      isLoading: false,
      registeredUsers: []
    }
  },
  mounted() {
    this.startTypingAnimation();
    this.loadRegisteredUsers();
    this.checkRememberedUser();
  },
  beforeUnmount() {
    if (this.typingTimeout) clearTimeout(this.typingTimeout);
  },
  methods: {
    // ==================== TYPING ANIMATION ====================
    startTypingAnimation() {
      this.typeText();
    },

    typeText() {
      const currentFullText = this.universityNames[this.currentTextIndex];

      if (!this.isDeleting) {
        this.isTyping = true;
        this.displayedText = currentFullText.substring(0, this.displayedText.length + 1);

        if (this.displayedText === currentFullText) {
          this.isTyping = false;
          this.typingTimeout = setTimeout(() => {
            this.isDeleting = true;
            this.typeText();
          }, 10000);
          return;
        }
        this.typingTimeout = setTimeout(() => this.typeText(), 100);
      } else {
        this.isTyping = true;
        this.displayedText = currentFullText.substring(0, this.displayedText.length - 1);

        if (this.displayedText === '') {
          this.isDeleting = false;
          this.currentTextIndex = (this.currentTextIndex + 1) % this.universityNames.length;
          this.typingTimeout = setTimeout(() => this.typeText(), 500);
          return;
        }
        this.typingTimeout = setTimeout(() => this.typeText(), 50);
      }
    },

    // ==================== LOAD DATA ====================
    loadRegisteredUsers() {
      // Using storage utility
      this.registeredUsers = storage.getAllUsers();
      console.log('Loaded registered users:', this.registeredUsers);
    },

    checkRememberedUser() {
      // Using storage utility
      const rememberedEmail = storage.getRememberedUser();
      if (rememberedEmail) {
        this.credentials.emailOrId = rememberedEmail;
        this.rememberMe = true;
      }
    },

    // ==================== FORM HELPERS ====================
    fillCredentials(user) {
      this.credentials.emailOrId = user.email;
      this.credentials.password = '';
      this.loginError = '';
      this.errors = {};
    },

    // ==================== FORM VALIDATION ====================
    validateForm() {
      this.errors = {};
      this.loginError = '';

      if (!this.credentials.emailOrId.trim()) {
        this.errors.emailOrId = 'Email or Student ID is required';
      }

      if (!this.credentials.password) {
        this.errors.password = 'Password is required';
      }

      return Object.keys(this.errors).length === 0;
    },

    // ==================== LOGIN ====================
    handleLogin() {
      if (!this.validateForm()) return;

      this.isLoading = true;
      this.loginError = '';

      // Simulate API call delay
      setTimeout(() => {
        // Find user using storage utility
        const user = storage.findUser(this.credentials.emailOrId);

        if (user) {
          if (user.password === this.credentials.password) {
            // Login successful
            this.loginSuccess(user);
          } else {
            this.loginError = 'Incorrect password. Please try again.';
          }
        } else {
          this.loginError = 'No account found with this email or Student ID.';
        }

        this.isLoading = false;
      }, 1500);
    },

    // ==================== LOGIN SUCCESS ====================
    loginSuccess(user) {
      // Store current user session using storage utility
      storage.loginUser(user);

      // Remember user if checkbox is checked
      if (this.rememberMe) {
        storage.rememberUser(user.email);
      } else {
        storage.clearRememberedUser();
      }

      console.log('✅ Login successful:', user.email);

      // Redirect to dashboard
      this.$router.push('/dashboard');
    }
  }
}
</script>

<style scoped>
/* Background */
.page-container {
  min-height: 100vh;
  position: relative;
  background-image: url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
}

.background-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(30, 81, 40, 0.92) 0%, rgba(78, 159, 61, 0.88) 100%);
}

.main-content {
  position: relative;
  z-index: 1;
  display: flex;
  min-height: 100vh;
  padding: 30px;
  gap: 40px;
}

/* Welcome Section */
.welcome-section {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.welcome-content {
  color: white;
  max-width: 500px;
}

.university-badge {
  margin-bottom: 20px;
}

.badge-icon {
  font-size: 60px;
  display: inline-block;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.welcome-content h1 {
  font-size: 24px;
  font-weight: 400;
  margin-bottom: 5px;
  opacity: 0.9;
}

.typing-text {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 15px;
  min-height: 80px;
  display: flex;
  align-items: center;
}

.cursor {
  display: inline-block;
  margin-left: 3px;
  font-weight: 400;
  animation: blink 1s infinite;
}

.cursor.typing {
  animation: none;
  opacity: 1;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.divider {
  width: 60px;
  height: 4px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 2px;
  margin-bottom: 15px;
}

.tagline {
  font-size: 18px;
  opacity: 0.9;
  margin-bottom: 40px;
}

.login-benefits {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 20px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  backdrop-filter: blur(10px);
  font-size: 16px;
  transition: transform 0.3s ease;
}

.benefit-item:hover {
  transform: translateX(10px);
}

/* Form Section */
.form-section {
  width: 480px;
  display: flex;
  align-items: center;
}

.form-card {
  background: white;
  border-radius: 20px;
  padding: 40px;
  width: 100%;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
}

.form-header {
  text-align: center;
  margin-bottom: 30px;
}

.avatar {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #1e5128 0%, #4e9f3d 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  font-size: 35px;
}

.form-header h3 {
  color: #1e5128;
  font-size: 26px;
  margin-bottom: 5px;
}

.form-header p {
  color: #888;
  font-size: 14px;
}

/* Alert */
.alert {
  padding: 15px 20px;
  border-radius: 10px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  animation: shake 0.5s ease;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

.alert-error {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #dc2626;
}

.alert-icon {
  font-size: 18px;
}

/* Form */
.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  font-size: 14px;
  color: #555;
  margin-bottom: 8px;
  font-weight: 500;
}

.input-with-icon {
  position: relative;
}

.input-icon {
  position: absolute;
  left: 15px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 16px;
}

.input-with-icon input {
  width: 100%;
  padding: 14px 45px;
  border: 2px solid #e8e8e8;
  border-radius: 12px;
  font-size: 15px;
  transition: all 0.3s ease;
  background: #fafafa;
}

.input-with-icon input:focus {
  outline: none;
  border-color: #4e9f3d;
  background: white;
  box-shadow: 0 0 0 4px rgba(78, 159, 61, 0.1);
}

.input-with-icon input.error {
  border-color: #e74c3c;
  background: #fff5f5;
}

.toggle-password {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
}

.error-msg {
  color: #e74c3c;
  font-size: 12px;
  margin-top: 5px;
  display: block;
}

/* Form Options */
.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #666;
}

.remember-me input {
  width: auto;
}

.forgot-password {
  color: #4e9f3d;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
}

.forgot-password:hover {
  text-decoration: underline;
}

/* Button */
.btn-login {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #1e5128 0%, #4e9f3d 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-login:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(30, 81, 40, 0.4);
}

.btn-login:disabled {
  opacity: 0.8;
  cursor: not-allowed;
}

.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Register Link */
.register-link {
  text-align: center;
  margin-top: 25px;
  font-size: 14px;
  color: #888;
}

.register-link a {
  color: #4e9f3d;
  text-decoration: none;
  font-weight: 600;
}

/* Demo Info */
.demo-info {
  margin-top: 30px;
  padding-top: 25px;
  border-top: 1px dashed #e0e0e0;
}

.demo-title {
  font-size: 13px;
  color: #888;
  margin-bottom: 15px;
  text-align: center;
}

.demo-users {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.demo-user {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 15px;
  background: #f8f9fa;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.demo-user:hover {
  background: #e8f5e9;
  transform: translateX(5px);
}

.user-avatar {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #1e5128 0%, #4e9f3d 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 14px;
}

.user-info {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

.user-email {
  font-size: 12px;
  color: #888;
}

/* Responsive */
@media (max-width: 1024px) {
  .main-content {
    flex-direction: column;
    padding: 20px;
  }

  .form-section {
    width: 100%;
    max-width: 480px;
    margin: 0 auto;
  }

  .welcome-section {
    padding: 30px 20px;
  }
}

@media (max-width: 600px) {
  .form-card {
    padding: 30px 20px;
  }

  .typing-text {
    font-size: 24px;
    min-height: 60px;
  }

  .login-benefits {
    display: none;
  }
}
</style>
