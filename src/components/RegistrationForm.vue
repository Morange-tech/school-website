<template>
  <div class="page-container">
    <div class="background-overlay"></div>

    <div class="main-content">
      <!-- Left Side - Welcome Message -->
      <div class="welcome-section">
        <div class="welcome-content">
          <div class="university-badge">
            <span class="badge-icon">🎓</span>
          </div>
          <h1>Welcome to</h1>

          <!-- Animated Typing Text -->
          <h2 class="typing-text">
            <span class="typed-text">{{ displayedText }}</span>
            <span class="cursor" :class="{ 'typing': isTyping }">|</span>
          </h2>

          <div class="divider"></div>
          <p class="tagline">Empowering Minds, Building Futures</p>

          <div class="features">
            <div class="feature-item">
              <span class="feature-icon">📚</span>
              <div>
                <h4>Quality Education</h4>
                <p>World-class academic programs</p>
              </div>
            </div>
            <div class="feature-item">
              <span class="feature-icon">🌍</span>
              <div>
                <h4>Global Recognition</h4>
                <p>Internationally accredited degrees</p>
              </div>
            </div>
            <div class="feature-item">
              <span class="feature-icon">💡</span>
              <div>
                <h4>Innovation Hub</h4>
                <p>Research & development excellence</p>
              </div>
            </div>
          </div>

          <div class="stats">
            <div class="stat-item">
              <span class="stat-number">20K+</span>
              <span class="stat-label">Students</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">500+</span>
              <span class="stat-label">Faculty</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">50+</span>
              <span class="stat-label">Programs</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Side - Registration Form -->
      <div class="form-section">
        <div class="form-card">
          <div class="form-header">
            <h3>Student Registration</h3>
            <p>Create your account to get started</p>
          </div>

          <!-- Step Indicators -->
          <div class="step-indicators">
            <div
              class="step"
              :class="{ 'active': currentStep >= 1, 'completed': currentStep > 1 }"
            >
              <div class="step-circle">
                <span v-if="currentStep > 1">✓</span>
                <span v-else>1</span>
              </div>
              <span class="step-label">Personal</span>
            </div>
            <div class="step-line" :class="{ 'active': currentStep > 1 }"></div>
            <div
              class="step"
              :class="{ 'active': currentStep >= 2, 'completed': currentStep > 2 }"
            >
              <div class="step-circle">
                <span v-if="currentStep > 2">✓</span>
                <span v-else>2</span>
              </div>
              <span class="step-label">Academic</span>
            </div>
            <div class="step-line" :class="{ 'active': currentStep > 2 }"></div>
            <div
              class="step"
              :class="{ 'active': currentStep >= 3 }"
            >
              <div class="step-circle">3</div>
              <span class="step-label">Security</span>
            </div>
          </div>

          <form @submit.prevent="handleSubmit">
            <!-- Step 1: Personal Information -->
            <div class="form-content" v-show="currentStep === 1">
              <h4 class="section-title">📋 Personal Information</h4>

              <div class="form-row">
                <div class="form-group">
                  <label>First Name *</label>
                  <input
                    type="text"
                    v-model="formData.firstName"
                    :class="{ 'error': errors.firstName }"
                    placeholder="Enter first name"
                  >
                  <span class="error-msg" v-if="errors.firstName">{{ errors.firstName }}</span>
                </div>
                <div class="form-group">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    v-model="formData.lastName"
                    :class="{ 'error': errors.lastName }"
                    placeholder="Enter last name"
                  >
                  <span class="error-msg" v-if="errors.lastName">{{ errors.lastName }}</span>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    v-model="formData.email"
                    :class="{ 'error': errors.email }"
                    placeholder="your.email@example.com"
                  >
                  <span class="error-msg" v-if="errors.email">{{ errors.email }}</span>
                </div>
                <div class="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    v-model="formData.phone"
                    :class="{ 'error': errors.phone }"
                    placeholder="+237 6XX XXX XXX"
                  >
                  <span class="error-msg" v-if="errors.phone">{{ errors.phone }}</span>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Date of Birth *</label>
                  <input
                    type="date"
                    v-model="formData.dateOfBirth"
                    :class="{ 'error': errors.dateOfBirth }"
                  >
                  <span class="error-msg" v-if="errors.dateOfBirth">{{ errors.dateOfBirth }}</span>
                </div>
                <div class="form-group">
                  <label>Gender *</label>
                  <select
                    v-model="formData.gender"
                    :class="{ 'error': errors.gender }"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                  <span class="error-msg" v-if="errors.gender">{{ errors.gender }}</span>
                </div>
              </div>
            </div>

            <!-- Step 2: Academic Information -->
            <div class="form-content" v-show="currentStep === 2">
              <h4 class="section-title">🎓 Academic Information</h4>

              <div class="form-row">
                <div class="form-group">
                  <label>Student ID *</label>
                  <input
                    type="text"
                    v-model="formData.studentId"
                    :class="{ 'error': errors.studentId }"
                    placeholder="e.g., IUG2024001"
                  >
                  <span class="error-msg" v-if="errors.studentId">{{ errors.studentId }}</span>
                </div>
                <div class="form-group">
                  <label>Academic Year *</label>
                  <select
                    v-model="formData.academicYear"
                    :class="{ 'error': errors.academicYear }"
                  >
                    <option value="">Select Year</option>
                    <option value="1">First Year</option>
                    <option value="2">Second Year</option>
                    <option value="3">Third Year</option>
                    <option value="4">Fourth Year</option>
                    <option value="5">Fifth Year</option>
                  </select>
                  <span class="error-msg" v-if="errors.academicYear">{{ errors.academicYear }}</span>
                </div>
              </div>

              <div class="form-group">
                <label>Faculty *</label>
                <select
                  v-model="formData.faculty"
                  :class="{ 'error': errors.faculty }"
                >
                  <option value="">Select Faculty</option>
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
                <span class="error-msg" v-if="errors.faculty">{{ errors.faculty }}</span>
              </div>

              <div class="form-group">
                <label>Program / Major *</label>
                <input
                  type="text"
                  v-model="formData.program"
                  :class="{ 'error': errors.program }"
                  placeholder="e.g., Computer Engineering"
                >
                <span class="error-msg" v-if="errors.program">{{ errors.program }}</span>
              </div>
            </div>

            <!-- Step 3: Account Security -->
            <div class="form-content" v-show="currentStep === 3">
              <h4 class="section-title">🔐 Account Security</h4>

              <div class="form-group">
                <label>Password *</label>
                <div class="password-input">
                  <input
                    :type="showPassword ? 'text' : 'password'"
                    v-model="formData.password"
                    :class="{ 'error': errors.password }"
                    placeholder="Minimum 8 characters"
                  >
                  <button type="button" class="toggle-password" @click="showPassword = !showPassword">
                    {{ showPassword ? '👁️' : '👁️‍🗨️' }}
                  </button>
                </div>
                <span class="error-msg" v-if="errors.password">{{ errors.password }}</span>

                <div class="password-strength" v-if="formData.password">
                  <div class="strength-bar">
                    <div
                      class="strength-fill"
                      :style="{ width: passwordStrength.width }"
                      :class="passwordStrength.class"
                    ></div>
                  </div>
                  <span class="strength-text" :class="passwordStrength.class">
                    {{ passwordStrength.text }}
                  </span>
                </div>
              </div>

              <div class="form-group">
                <label>Confirm Password *</label>
                <input
                  type="password"
                  v-model="formData.confirmPassword"
                  :class="{ 'error': errors.confirmPassword }"
                  placeholder="Re-enter your password"
                >
                <span class="error-msg" v-if="errors.confirmPassword">{{ errors.confirmPassword }}</span>
              </div>

              <div class="terms-checkbox">
                <label class="checkbox-label">
                  <input type="checkbox" v-model="formData.agreeTerms">
                  <span class="custom-checkbox"></span>
                  I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
                </label>
                <span class="error-msg" v-if="errors.agreeTerms">{{ errors.agreeTerms }}</span>
              </div>
            </div>

            <!-- Navigation Buttons -->
            <div class="form-navigation">
              <button
                type="button"
                class="btn btn-back"
                v-if="currentStep > 1"
                @click="prevStep"
              >
                ← Back
              </button>
              <div class="spacer" v-else></div>

              <button
                type="button"
                class="btn btn-next"
                v-if="currentStep < 3"
                @click="nextStep"
              >
                Next →
              </button>
              <button
                type="submit"
                class="btn btn-register"
                v-else
                :disabled="isSubmitting"
              >
                <span v-if="!isSubmitting">🎉 Register Now</span>
                <span v-else>Processing...</span>
              </button>
            </div>
          </form>

          <div class="login-link">
            Already have an account? <router-link to="/login">Sign In</router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- Success Modal -->
    <div class="modal-overlay" v-if="showSuccess">
      <div class="modal">
        <div class="success-animation">
          <div class="checkmark-circle">
            <div class="checkmark"></div>
          </div>
        </div>
        <h3>Registration Successful! 🎉</h3>
        <p>Welcome to IUG, <strong>{{ formData.firstName }} {{ formData.lastName }}</strong>!</p>

        <div class="user-summary">
          <div class="summary-item">
            <span class="label">Student ID:</span>
            <span class="value">{{ formData.studentId }}</span>
          </div>
          <div class="summary-item">
            <span class="label">Email:</span>
            <span class="value">{{ formData.email }}</span>
          </div>
          <div class="summary-item">
            <span class="label">Faculty:</span>
            <span class="value">{{ formData.faculty }}</span>
          </div>
        </div>

        <p class="redirect-msg">
          <span class="loader"></span>
          Redirecting to login page in <strong>{{ countdown }}</strong> seconds...
        </p>

        <button class="btn btn-modal" @click="goToLogin">
          Go to Login Now
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import storage from '@/utils/storage.js';

export default {
  name: 'RegistrationForm',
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
      typingSpeed: 100,
      deletingSpeed: 50,
      pauseDuration: 10000,
      typingTimeout: null,

      // Form
      currentStep: 1,
      showPassword: false,
      isSubmitting: false,
      showSuccess: false,
      countdown: 5,
      countdownInterval: null,

      formData: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: '',
        studentId: '',
        faculty: '',
        program: '',
        academicYear: '',
        password: '',
        confirmPassword: '',
        agreeTerms: false
      },
      errors: {}
    }
  },
  computed: {
    passwordStrength() {
      const password = this.formData.password;
      if (password.length < 4) {
        return { width: '25%', class: 'weak', text: 'Weak' };
      } else if (password.length < 8) {
        return { width: '50%', class: 'fair', text: 'Fair' };
      } else if (password.length < 12 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
        return { width: '75%', class: 'good', text: 'Good' };
      } else if (password.length >= 12 && /[A-Z]/.test(password) && /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) {
        return { width: '100%', class: 'strong', text: 'Strong' };
      }
      return { width: '50%', class: 'fair', text: 'Fair' };
    }
  },
  mounted() {
    this.startTypingAnimation();
  },
  beforeUnmount() {
    if (this.typingTimeout) clearTimeout(this.typingTimeout);
    if (this.countdownInterval) clearInterval(this.countdownInterval);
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
          }, this.pauseDuration);
          return;
        }
        this.typingTimeout = setTimeout(() => this.typeText(), this.typingSpeed);
      } else {
        this.isTyping = true;
        this.displayedText = currentFullText.substring(0, this.displayedText.length - 1);

        if (this.displayedText === '') {
          this.isDeleting = false;
          this.currentTextIndex = (this.currentTextIndex + 1) % this.universityNames.length;
          this.typingTimeout = setTimeout(() => this.typeText(), 500);
          return;
        }
        this.typingTimeout = setTimeout(() => this.typeText(), this.deletingSpeed);
      }
    },

    // ==================== FORM VALIDATION ====================
    validateStep(step) {
      this.errors = {};

      if (step === 1) {
        if (!this.formData.firstName.trim()) {
          this.errors.firstName = 'First name is required';
        }
        if (!this.formData.lastName.trim()) {
          this.errors.lastName = 'Last name is required';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!this.formData.email.trim()) {
          this.errors.email = 'Email is required';
        } else if (!emailRegex.test(this.formData.email)) {
          this.errors.email = 'Enter a valid email';
        } else if (storage.isEmailExists(this.formData.email)) {
          this.errors.email = 'This email is already registered';
        }

        if (!this.formData.phone.trim()) {
          this.errors.phone = 'Phone number is required';
        }
        if (!this.formData.dateOfBirth) {
          this.errors.dateOfBirth = 'Date of birth is required';
        }
        if (!this.formData.gender) {
          this.errors.gender = 'Please select gender';
        }
      }

      if (step === 2) {
        if (!this.formData.studentId.trim()) {
          this.errors.studentId = 'Student ID is required';
        } else if (storage.isStudentIdExists(this.formData.studentId)) {
          this.errors.studentId = 'This Student ID is already registered';
        }
        if (!this.formData.academicYear) {
          this.errors.academicYear = 'Please select academic year';
        }
        if (!this.formData.faculty) {
          this.errors.faculty = 'Please select a faculty';
        }
        if (!this.formData.program.trim()) {
          this.errors.program = 'Program is required';
        }
      }

      if (step === 3) {
        if (!this.formData.password) {
          this.errors.password = 'Password is required';
        } else if (this.formData.password.length < 8) {
          this.errors.password = 'Password must be at least 8 characters';
        }
        if (!this.formData.confirmPassword) {
          this.errors.confirmPassword = 'Please confirm password';
        } else if (this.formData.password !== this.formData.confirmPassword) {
          this.errors.confirmPassword = 'Passwords do not match';
        }
        if (!this.formData.agreeTerms) {
          this.errors.agreeTerms = 'You must agree to the terms';
        }
      }

      return Object.keys(this.errors).length === 0;
    },

    // ==================== NAVIGATION ====================
    nextStep() {
      if (this.validateStep(this.currentStep)) {
        this.currentStep++;
      }
    },

    prevStep() {
      this.currentStep--;
      this.errors = {};
    },

    // ==================== FORM SUBMISSION ====================
    handleSubmit() {
      if (this.validateStep(3)) {
        this.isSubmitting = true;

        setTimeout(() => {
          // Double-check if email exists (in case of race condition)
          if (storage.isEmailExists(this.formData.email)) {
            this.errors.email = 'This email is already registered';
            this.isSubmitting = false;
            this.currentStep = 1; // Go back to step 1 to show error
            return;
          }

          // Double-check if student ID exists
          if (storage.isStudentIdExists(this.formData.studentId)) {
            this.errors.studentId = 'This Student ID is already registered';
            this.isSubmitting = false;
            this.currentStep = 2; // Go back to step 2 to show error
            return;
          }

          // Save user to localStorage using storage utility
          storage.saveUser({
            firstName: this.formData.firstName,
            lastName: this.formData.lastName,
            email: this.formData.email,
            phone: this.formData.phone,
            dateOfBirth: this.formData.dateOfBirth,
            gender: this.formData.gender,
            studentId: this.formData.studentId,
            faculty: this.formData.faculty,
            program: this.formData.program,
            academicYear: this.formData.academicYear,
            password: this.formData.password
          });

          this.isSubmitting = false;
          this.showSuccess = true;
          this.startCountdown();
        }, 1500);
      }
    },

    // ==================== COUNTDOWN & REDIRECT ====================
    startCountdown() {
      this.countdown = 5;
      this.countdownInterval = setInterval(() => {
        this.countdown--;
        if (this.countdown <= 0) {
          clearInterval(this.countdownInterval);
          this.goToLogin();
        }
      }, 1000);
    },

    goToLogin() {
      if (this.countdownInterval) clearInterval(this.countdownInterval);
      this.$router.push('/login');
    }
  }
}
</script>

<style scoped>
/* Background */
.page-container {
  min-height: 100vh;
  position: relative;
  background-image: url('https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80');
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
  background: linear-gradient(135deg, rgba(30, 81, 40, 0.9) 0%, rgba(78, 159, 61, 0.85) 100%);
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

.features {
  margin-bottom: 40px;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 20px;
  padding: 15px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  backdrop-filter: blur(10px);
  transition: transform 0.3s ease;
}

.feature-item:hover {
  transform: translateX(10px);
}

.feature-icon {
  font-size: 28px;
}

.feature-item h4 {
  font-size: 16px;
  margin-bottom: 3px;
}

.feature-item p {
  font-size: 13px;
  opacity: 0.8;
}

.stats {
  display: flex;
  gap: 30px;
}

.stat-item {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 32px;
  font-weight: 700;
}

.stat-label {
  font-size: 14px;
  opacity: 0.8;
}

/* Form Section */
.form-section {
  width: 550px;
  display: flex;
  align-items: center;
}

.form-card {
  background: white;
  border-radius: 20px;
  padding: 35px;
  width: 100%;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
}

.form-header {
  text-align: center;
  margin-bottom: 25px;
}

.form-header h3 {
  color: #1e5128;
  font-size: 24px;
  margin-bottom: 5px;
}

.form-header p {
  color: #888;
  font-size: 14px;
}

/* Step Indicators */
.step-indicators {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 30px;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.step-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: #999;
  transition: all 0.3s ease;
}

.step.active .step-circle {
  background: #4e9f3d;
  color: white;
}

.step.completed .step-circle {
  background: #1e5128;
  color: white;
}

.step-label {
  font-size: 12px;
  color: #999;
  font-weight: 500;
}

.step.active .step-label {
  color: #1e5128;
}

.step-line {
  width: 60px;
  height: 3px;
  background: #e0e0e0;
  margin: 0 10px;
  margin-bottom: 20px;
  border-radius: 2px;
  transition: all 0.3s ease;
}

.step-line.active {
  background: #4e9f3d;
}

/* Form Content */
.form-content {
  min-height: 280px;
}

.section-title {
  color: #1e5128;
  font-size: 16px;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #f0f0f0;
}

.form-row {
  display: flex;
  gap: 15px;
}

.form-group {
  flex: 1;
  margin-bottom: 18px;
}

label {
  display: block;
  font-size: 13px;
  color: #555;
  margin-bottom: 6px;
  font-weight: 500;
}

input, select {
  width: 100%;
  padding: 12px 14px;
  border: 2px solid #e8e8e8;
  border-radius: 10px;
  font-size: 14px;
  transition: all 0.3s ease;
  background: #fafafa;
}

input:focus, select:focus {
  outline: none;
  border-color: #4e9f3d;
  background: white;
  box-shadow: 0 0 0 4px rgba(78, 159, 61, 0.1);
}

input.error, select.error {
  border-color: #e74c3c;
  background: #fff5f5;
}

.error-msg {
  color: #e74c3c;
  font-size: 11px;
  margin-top: 4px;
  display: block;
}

/* Password */
.password-input {
  position: relative;
}

.password-input input {
  padding-right: 45px;
}

.toggle-password {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
}

.password-strength {
  margin-top: 8px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.strength-bar {
  flex: 1;
  height: 4px;
  background: #e0e0e0;
  border-radius: 2px;
  overflow: hidden;
}

.strength-fill {
  height: 100%;
  border-radius: 2px;
  transition: all 0.3s ease;
}

.strength-fill.weak { background: #e74c3c; }
.strength-fill.fair { background: #f39c12; }
.strength-fill.good { background: #3498db; }
.strength-fill.strong { background: #27ae60; }

.strength-text {
  font-size: 11px;
  font-weight: 600;
}

.strength-text.weak { color: #e74c3c; }
.strength-text.fair { color: #f39c12; }
.strength-text.good { color: #3498db; }
.strength-text.strong { color: #27ae60; }

/* Checkbox */
.terms-checkbox {
  margin-top: 10px;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
}

.checkbox-label input {
  width: auto;
  margin-top: 2px;
}

.checkbox-label a {
  color: #4e9f3d;
  text-decoration: none;
}

/* Navigation */
.form-navigation {
  display: flex;
  justify-content: space-between;
  margin-top: 25px;
  padding-top: 20px;
  border-top: 1px solid #f0f0f0;
}

.spacer {
  flex: 1;
}

.btn {
  padding: 12px 30px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
}

.btn-back {
  background: #f0f0f0;
  color: #666;
}

.btn-back:hover {
  background: #e0e0e0;
}

.btn-next, .btn-register {
  background: linear-gradient(135deg, #1e5128 0%, #4e9f3d 100%);
  color: white;
}

.btn-next:hover, .btn-register:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 20px rgba(78, 159, 61, 0.4);
}

.btn-register:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.login-link {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: #888;
}

.login-link a {
  color: #4e9f3d;
  text-decoration: none;
  font-weight: 600;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
}

.modal {
  background: white;
  padding: 40px 50px;
  border-radius: 20px;
  text-align: center;
  max-width: 450px;
  animation: modalIn 0.4s ease;
}

@keyframes modalIn {
  from {
    opacity: 0;
    transform: scale(0.8) translateY(20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

/* Success Checkmark Animation */
.success-animation {
  margin-bottom: 20px;
}

.checkmark-circle {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1e5128 0%, #4e9f3d 100%);
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: scaleIn 0.5s ease;
}

@keyframes scaleIn {
  0% { transform: scale(0); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

.checkmark {
  width: 25px;
  height: 45px;
  border: solid white;
  border-width: 0 5px 5px 0;
  transform: rotate(45deg);
  animation: checkmark 0.4s ease 0.3s forwards;
  opacity: 0;
}

@keyframes checkmark {
  0% { opacity: 0; height: 0; }
  100% { opacity: 1; height: 45px; }
}

.modal h3 {
  color: #1e5128;
  font-size: 24px;
  margin-bottom: 10px;
}

.modal p {
  color: #666;
  margin-bottom: 8px;
}

.user-summary {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 15px 20px;
  margin: 20px 0;
  text-align: left;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}

.summary-item:last-child {
  border-bottom: none;
}

.summary-item .label {
  color: #888;
  font-size: 13px;
}

.summary-item .value {
  color: #1e5128;
  font-weight: 600;
  font-size: 13px;
}

.redirect-msg {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #888;
  font-size: 14px;
  margin: 20px 0;
}

.loader {
  width: 16px;
  height: 16px;
  border: 2px solid #e0e0e0;
  border-top-color: #4e9f3d;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.btn-modal {
  background: linear-gradient(135deg, #1e5128 0%, #4e9f3d 100%);
  color: white;
  padding: 14px 40px;
  width: 100%;
}

/* Responsive */
@media (max-width: 1024px) {
  .main-content {
    flex-direction: column;
    padding: 20px;
  }

  .form-section {
    width: 100%;
    max-width: 550px;
    margin: 0 auto;
  }
}

@media (max-width: 600px) {
  .form-row {
    flex-direction: column;
    gap: 0;
  }

  .form-card {
    padding: 25px 20px;
  }

  .features {
    display: none;
  }

  .typing-text {
    font-size: 24px;
    min-height: 60px;
  }
}
</style>
