const AUTH_STORAGE_KEY = 'bootcamp-auth-state';
const USERS_STORAGE_KEY = 'bootcamp-users';

function loadUsers() {
  try {
    var stored = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
    if (!Array.isArray(stored) || stored.length === 0) {
      return [
        {
          username: 'demo',
          email: 'demo@example.com',
          password: 'demo123',
          avatar: '',
          profile: {
            fullName: 'Demo User',
            email: 'demo@example.com',
            mobile: '555123456',
            age: 26
          },
          courses: []
        }
      ];
    }
    return stored;
  } catch (error) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

var users = loadUsers();

var authState = loadAuthState();

function loadAuthState() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY)) || { user: null };
  } catch (error) {
    return { user: null };
  }
}

function saveAuthState() {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authState));
}

function isAuthorized() {
  return authState.user !== null;
}

function getCurrentUser() {
  return authState.user;
}

function getUserCourses() {
  return authState.user && Array.isArray(authState.user.courses) ? authState.user.courses : [];
}

function setUserCourses(courses) {
  if (authState.user) {
    authState.user.courses = courses;
    updateStoredUser(authState.user);
    saveAuthState();
  }
}

function updateStoredUser(user) {
  var existing = users.find(function(u) { return u.email === user.email; });
  if (existing) {
    existing.username = user.username || existing.username;
    existing.avatar = user.avatar || existing.avatar;
    existing.profile = user.profile || existing.profile;
    existing.courses = user.courses || existing.courses;
    existing.password = user.password || existing.password;
  } else {
    users.push(user);
  }
  saveUsers(users);
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateText(value, minLength) {
  return typeof value === 'string' && value.trim().length >= minLength;
}

function validateGeorgianPhone(value) {
  var digits = value.replace(/\D/g, '');
  return digits.length === 9 && digits[0] === '5';
}

function getFieldElement(id) {
  return document.getElementById(id);
}

function setFieldError(fieldId, message) {
  var field = getFieldElement(fieldId);
  if (!field) return;
  field.classList.add('invalid');
  var errorId = fieldId + 'Error';
  var errorEl = document.getElementById(errorId);
  if (!errorEl) {
    errorEl = document.createElement('div');
    errorEl.id = errorId;
    errorEl.className = 'field-error';
    field.parentNode.appendChild(errorEl);
  }
  errorEl.textContent = message;
}

function clearFieldError(fieldId) {
  var field = getFieldElement(fieldId);
  if (!field) return;
  field.classList.remove('invalid');
  var errorEl = document.getElementById(fieldId + 'Error');
  if (errorEl) {
    errorEl.remove();
  }
}

function clearFormErrors(formId) {
  var form = document.getElementById(formId);
  if (!form) return;
  var errors = form.querySelectorAll('.field-error');
  errors.forEach(function(error) { error.remove(); });
  var fields = form.querySelectorAll('.form-input');
  fields.forEach(function(input) { input.classList.remove('invalid'); });
}

function setFormMessage(id, message, type) {
  var container = document.getElementById(id);
  if (!container) return;
  container.textContent = message;
  container.className = type === 'error' ? 'form-message error' : 'form-message success';
}

function clearFormMessage(id) {
  var container = document.getElementById(id);
  if (!container) return;
  container.textContent = '';
  container.className = 'form-message';
}

function refreshPage() {
  if (typeof renderPage === 'function') {
    renderPage();
  } else if (typeof render === 'function') {
    render();
  }
}

function logout() {
  authState = { user: null };
  saveAuthState();
  refreshPage();
}

function loginUser(email, password) {
  clearFormErrors('loginForm');
  clearFormMessage('loginMessage');

  if (!validateText(email, 3) || !validateEmail(email)) {
    setFieldError('loginEmail', 'Please enter a valid email with at least 3 characters.');
    return false;
  }
  if (!validateText(password, 3)) {
    setFieldError('loginPassword', 'Password must contain at least 3 characters.');
    return false;
  }

  var user = users.find(function(user) { return user.email.toLowerCase() === email.toLowerCase(); });
  if (!user || user.password !== password) {
    setFormMessage('loginMessage', 'Invalid email or password.', 'error');
    return false;
  }

  authState.user = JSON.parse(JSON.stringify(user));
  saveAuthState();
  refreshPage();
  closeModal('loginModal');
  return true;
}

function registerUser(username, email, password, confirmPassword, avatarFile) {
  clearFormErrors('signupForm');
  clearFormMessage('signupMessage');

  if (!validateText(username, 3)) {
    setFieldError('signupUsername', 'Username must be at least 3 characters.');
    return false;
  }
  if (!validateText(email, 3) || !validateEmail(email)) {
    setFieldError('signupEmail', 'Please enter a valid email.');
    return false;
  }
  if (!validateText(password, 3)) {
    setFieldError('signupPassword', 'Password must contain at least 3 characters.');
    return false;
  }
  if (password !== confirmPassword) {
    setFieldError('signupConfirmPassword', 'Passwords must match.');
    return false;
  }

  if (users.some(function(user) { return user.email.toLowerCase() === email.toLowerCase(); })) {
    setFieldError('signupEmail', 'Email is already in use.');
    return false;
  }
  if (users.some(function(user) { return user.username.toLowerCase() === username.toLowerCase(); })) {
    setFieldError('signupUsername', 'Username is already taken.');
    return false;
  }

  var avatar = '';
  if (avatarFile && avatarFile.type) {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(avatarFile.type)) {
      setFieldError('signupAvatar', 'Only JPG, PNG, or WebP images are allowed.');
      return false;
    }
    avatar = URL.createObjectURL(avatarFile);
  }

  var newUser = {
    username: username.trim(),
    email: email.trim().toLowerCase(),
    password: password,
    avatar: avatar,
    profile: { fullName: '', email: email.trim().toLowerCase(), mobile: '', age: '' },
    courses: []
  };

  users.push(newUser);
  saveUsers(users);
  authState.user = JSON.parse(JSON.stringify(newUser));
  saveAuthState();
  refreshPage();
  closeModal('signupModal');
  return true;
}

function updateProfile(fullName, mobile, age) {
  clearFormErrors('profileForm');
  clearFormMessage('profileMessage');

  if (!validateText(fullName, 3) || fullName.length > 50) {
    setFieldError('profileFullName', fullName.length > 50 ? 'Name must not exceed 50 characters.' : 'Name must be at least 3 characters.');
    return false;
  }
  if (!validateText(mobile, 3) || !validateGeorgianPhone(mobile)) {
    setFieldError('profileMobile', 'Please enter a valid Georgian mobile number (9 digits starting with 5).');
    return false;
  }
  if (!validateText(age.toString(), 1) || isNaN(age) || age < 16 || age > 120) {
    setFieldError('profileAge', age < 16 ? 'You must be at least 16 years old to enroll.' : 'Please enter a valid age.');
    return false;
  }

  if (!authState.user) {
    setFormMessage('profileMessage', 'You must be logged in to update your profile.', 'error');
    return false;
  }

  authState.user.profile.fullName = fullName.trim();
  authState.user.profile.mobile = mobile.replace(/\D/g, '');
  authState.user.profile.age = Number(age);
  updateStoredUser(authState.user);
  saveAuthState();
  refreshPage();
  closeModal('profileModal');
  return true;
}

function isProfileComplete() {
  if (!authState.user || !authState.user.profile) {
    return false;
  }
  var profile = authState.user.profile;
  return validateText(profile.fullName, 3) && validateGeorgianPhone(profile.mobile) && profile.age >= 16 && profile.age <= 120;
}

function openModal(id) {
  if (id === 'profileModal' && !isAuthorized()) {
    document.getElementById('loginModal').classList.add('show');
    return;
  }
  if (id === 'enrolledModal' && !isAuthorized()) {
    document.getElementById('loginModal').classList.add('show');
    return;
  }
  document.getElementById(id).classList.add('show');

  if (id === 'profileModal') {
    populateProfileForm();
  }
}

function closeModal(id) {
  var modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('show');
}

function closeSignup() {
  closeModal('signupModal');
  clearFormErrors('signupForm');
  clearFormMessage('signupMessage');
  document.getElementById('signupForm').reset();
  var preview = document.getElementById('signupAvatarPreview');
  if (preview) preview.src = '';
}

function populateProfileForm() {
  if (!authState.user) return;
  var profile = authState.user.profile || {};
  document.getElementById('profileFullName').value = profile.fullName || '';
  document.getElementById('profileEmail').value = authState.user.email || '';
  document.getElementById('profileMobile').value = profile.mobile || '';
  document.getElementById('profileAge').value = profile.age || '';
  if (authState.user.avatar) {
    var preview = document.getElementById('profileAvatarPreview');
    if (preview) {
      preview.src = authState.user.avatar;
      preview.style.display = 'block';
    }
  }
}

function togglePassword(inputId, btn) {
  var input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = '🙈';
  } else {
    input.type = 'password';
    btn.textContent = '👁';
  }
}

function handleLoginSubmit() {
  var email = document.getElementById('loginEmail').value;
  var password = document.getElementById('loginPassword').value;
  loginUser(email, password);
}

function handleSignupAvatarChange(event) {
  var file = event.target.files && event.target.files[0];
  var preview = document.getElementById('signupAvatarPreview');
  if (!preview) return;
  if (!file) {
    preview.style.display = 'none';
    preview.src = '';
    return;
  }
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    setFieldError('signupAvatar', 'Only JPG, PNG, or WebP images are allowed.');
    preview.style.display = 'none';
    preview.src = '';
    return;
  }
  clearFieldError('signupAvatar');
  preview.src = URL.createObjectURL(file);
  preview.style.display = 'block';
}

function handleSignupSubmit() {
  var username = document.getElementById('signupUsername').value;
  var email = document.getElementById('signupEmail').value;
  var password = document.getElementById('signupPassword').value;
  var confirmPassword = document.getElementById('signupConfirmPassword').value;
  var avatarFile = document.getElementById('signupAvatar').files[0];
  registerUser(username, email, password, confirmPassword, avatarFile);
}

function handleProfileSubmit() {
  var fullName = document.getElementById('profileFullName').value;
  var mobile = document.getElementById('profileMobile').value;
  var age = document.getElementById('profileAge').value;
  updateProfile(fullName, mobile, age);
}

function closeActiveModalOnEscape(event) {
  if (event.key !== 'Escape') return;
  var openModal = document.querySelector('.modal-overlay.show');
  if (openModal) {
    openModal.classList.remove('show');
  }
}

window.addEventListener('keydown', closeActiveModalOnEscape);

// ============================================
// NAVBAR - Top navigation bar
// ============================================
// Parameters:
// - isAuthorized: boolean - if true, shows profile avatar; if false, shows Login/Sign Up buttons
// - activePage: string - highlights the current page link ("browse" or "enrolled")

function renderNavbar(isAuthorized, activePage) {
  // Default parameter values
  isAuthorized = isAuthorized || false;
  activePage = activePage || "";
  
  return `
  <nav class="navbar">
    <div class="container">
      <!-- Logo - links to homepage -->
      <a href="index.html" class="navbar-logo">${ICONS.book}</a>
      
      <!-- Center navigation links -->
      <div class="navbar-center">
        <a href="browse.html" class="${activePage === 'browse' ? 'active' : ''}">${ICONS.book} Browse Courses</a>
        ${isAuthorized ? `<a href="enrolled.html" class="${activePage === 'enrolled' ? 'active' : ''}">${ICONS.book} Enrolled Courses</a>` : ''}
      </div>
      
      <!-- Right side - auth buttons or profile -->
      <div class="navbar-right">
        ${isAuthorized ? `
          <button class="navbar-bell">${ICONS.bell}</button>
          <button class="profile-button" onclick="openModal('profileModal')">
            <span class="profile-status ${isProfileComplete() ? 'complete' : 'incomplete'}"></span>
            <span>U</span>
          </button>
          <button class="btn btn-outline btn-sm" onclick="logout()">Logout</button>
        ` : `
          <button class="btn btn-outline btn-sm" onclick="openModal('loginModal')">Log In</button>
          <button class="btn btn-primary btn-sm" onclick="openModal('signupModal')">Sign Up</button>
        `}
      </div>
    </div>
  </nav>`;
}

// ============================================
// FOOTER - Site footer with links and contact
// ============================================

function renderFooter() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <!-- Brand section -->
        <div class="footer-brand">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
            <div class="navbar-logo">${ICONS.book}</div>
            <span style="font-weight:700;font-size:18px">Bootcamp</span>
          </div>
          <p>Your learning journey starts here! Browse courses and begin your journey.</p>
          <div class="footer-social">
            <a href="#">🌐</a>
            <a href="#">💬</a>
            <a href="#">📷</a>
            <a href="#">💼</a>
            <a href="#">▶</a>
          </div>
        </div>
        
        <!-- Explore links -->
        <div class="footer-col">
          <h4>Explore</h4>
          <ul>
            <li><a href="enrolled.html">Enrolled Courses</a></li>
            <li><a href="browse.html">Browse Courses</a></li>
          </ul>
        </div>
        
        <!-- Account links -->
        <div class="footer-col">
          <h4>Account</h4>
          <ul>
            <li><a href="#" onclick="openModal('profileModal');return false">My Profile</a></li>
          </ul>
        </div>
        
        <!-- Contact info -->
        <div class="footer-col">
          <h4>Contact</h4>
          <div class="contact-item">✉ enrolled@company.com</div>
          <div class="contact-item">📞 (+995) 555 111 222</div>
          <div class="contact-item">📍 Aghmashenebeli St.115</div>
        </div>
      </div>
      
      <!-- Bottom copyright -->
      <div class="footer-bottom">
        <p>Copyright © 2026 Redberry International</p>
        <p>All Rights Reserved | <a href="#">Terms and Conditions</a> | <a href="#">Privacy Policy</a></p>
      </div>
    </div>
  </footer>`;
}

function renderModals() {
  return `
  <!-- ====== LOGIN MODAL ====== -->
  <div id="loginModal" class="modal-overlay" onclick="if(event.target===this)closeModal('loginModal')">
    <div class="modal">
      <div class="modal-body">
        <button class="modal-close" onclick="closeModal('loginModal')">✕</button>
        <div class="modal-title">
          <h2>Log In</h2>
          <p>Access your courses and profile</p>
        </div>
        <form id="loginForm" onsubmit="event.preventDefault();handleLoginSubmit()">
          <div class="form-group">
            <label for="loginEmail">Email*</label>
            <input type="email" class="form-input" id="loginEmail" placeholder="you@example.com" onblur="clearFieldError('loginEmail')">
          </div>
          <div class="form-group">
            <label for="loginPassword">Password*</label>
            <div class="form-input-wrapper">
              <input type="password" class="form-input" id="loginPassword" placeholder="••••••••" onblur="clearFieldError('loginPassword')" style="padding-right:40px">
              <button type="button" class="toggle-password" onclick="togglePassword('loginPassword',this)">👁</button>
            </div>
          </div>
          <div id="loginMessage" class="form-message"></div>
          <button type="submit" class="btn btn-primary btn-full btn-lg">Log In</button>
        </form>
        <div class="form-divider">or</div>
        <p class="form-switch">Don't have an account? <button type="button" onclick="closeModal('loginModal');openModal('signupModal')">Sign Up</button></p>
      </div>
    </div>
  </div>

  <!-- ====== SIGNUP MODAL ====== -->
  <div id="signupModal" class="modal-overlay" onclick="if(event.target===this)closeSignup()">
    <div class="modal">
      <div class="modal-body">
        <button class="modal-close" onclick="closeSignup()">✕</button>
        <div class="modal-title">
          <h2>Sign Up</h2>
          <p>Create your account</p>
        </div>
        <form id="signupForm" onsubmit="event.preventDefault();handleSignupSubmit()">
          <div class="form-group">
            <label for="signupUsername">Username*</label>
            <input type="text" class="form-input" id="signupUsername" placeholder="Your username" onblur="clearFieldError('signupUsername')">
          </div>
          <div class="form-group">
            <label for="signupEmail">Email*</label>
            <input type="email" class="form-input" id="signupEmail" placeholder="you@example.com" onblur="clearFieldError('signupEmail')">
          </div>
          <div class="form-group">
            <label for="signupPassword">Password*</label>
            <div class="form-input-wrapper">
              <input type="password" class="form-input" id="signupPassword" placeholder="••••••••" onblur="clearFieldError('signupPassword')" style="padding-right:40px">
              <button type="button" class="toggle-password" onclick="togglePassword('signupPassword',this)">👁</button>
            </div>
          </div>
          <div class="form-group">
            <label for="signupConfirmPassword">Confirm Password*</label>
            <div class="form-input-wrapper">
              <input type="password" class="form-input" id="signupConfirmPassword" placeholder="••••••••" onblur="clearFieldError('signupConfirmPassword')" style="padding-right:40px">
              <button type="button" class="toggle-password" onclick="togglePassword('signupConfirmPassword',this)">👁</button>
            </div>
          </div>
          <div class="form-group">
            <label for="signupAvatar">Avatar (optional)</label>
            <input id="signupAvatar" type="file" accept="image/png,image/jpeg,image/webp" onchange="handleSignupAvatarChange(event)">
            <img id="signupAvatarPreview" class="avatar-preview" src="" alt="Avatar preview" style="display:none;margin-top:12px;border-radius:12px;max-width:100%;height:auto;" />
          </div>
          <div id="signupMessage" class="form-message"></div>
          <button type="submit" class="btn btn-primary btn-full btn-lg">Sign Up</button>
        </form>
        <div class="form-divider">or</div>
        <p class="form-switch">Already have an account? <button type="button" onclick="closeSignup();openModal('loginModal')">Log In</button></p>
      </div>
    </div>
  </div>

  <!-- ====== PROFILE MODAL ====== -->
  <div id="profileModal" class="modal-overlay" onclick="if(event.target===this)closeModal('profileModal')">
    <div class="modal" style="width:460px;max-width:95vw;">
      <div class="modal-body">
        <button class="modal-close" onclick="closeModal('profileModal')">✕</button>
        <div class="modal-title">
          <h2>Profile</h2>
          <p>Complete your profile to enroll in courses</p>
        </div>
        <div class="profile-avatar-section">
          <div class="profile-avatar" id="profileAvatarPlaceholder">${ICONS.user}</div>
          <div>
            <p id="profileNameLabel">Profile Status</p>
            <span class="profile-status-label">${isProfileComplete() ? 'Complete Profile ✓' : 'Incomplete Profile'}</span>
          </div>
        </div>
        <img id="profileAvatarPreview" class="avatar-preview" src="" alt="Avatar preview" style="display:none;margin-bottom:16px;" />
        <form id="profileForm" onsubmit="event.preventDefault();handleProfileSubmit()">
          <div class="form-group">
            <label for="profileFullName">Full Name*</label>
            <input type="text" class="form-input" id="profileFullName" onblur="clearFieldError('profileFullName')">
          </div>
          <div class="form-group">
            <label for="profileEmail">Email*</label>
            <input type="email" class="form-input" id="profileEmail" disabled>
          </div>
          <div class="form-group">
            <label for="profileMobile">Mobile Number*</label>
            <input type="text" class="form-input" id="profileMobile" placeholder="5XXXXXXXX" onblur="clearFieldError('profileMobile')">
          </div>
          <div class="form-group">
            <label for="profileAge">Age*</label>
            <input type="number" class="form-input" id="profileAge" min="16" max="120" onblur="clearFieldError('profileAge')">
          </div>
          <div id="profileMessage" class="form-message"></div>
          <button type="submit" class="btn btn-primary btn-full btn-lg">Save Profile</button>
        </form>
      </div>
    </div>
  </div>

  <!-- ====== CONFLICT WARNING MODAL ====== -->
  <div id="conflictModal" class="modal-overlay" onclick="if(event.target===this)closeModal('conflictModal')">
    <div class="modal" style="width:420px">
      <div class="modal-body">
        <button class="modal-close" onclick="closeModal('conflictModal')">✕</button>
        <div class="modal-title">
          <h2>Schedule Conflict</h2>
          <p id="conflictText">You are already enrolled in a course at the same time.</p>
        </div>
        <div class="conflict-actions">
          <button class="btn btn-outline btn-full btn-sm" onclick="closeModal('conflictModal')">Cancel</button>
          <button class="btn btn-primary btn-full btn-sm" id="conflictContinueBtn">Continue Anyway</button>
        </div>
      </div>
    </div>
  </div>`;
}

function renderCourseCard(course) {
  return `
  <div class="course-card">
    <!-- Image with rating badge -->
    <div class="course-card-img">
      <img src="${course.image}" alt="${course.title}" loading="lazy">
      <div class="course-card-rating">${ICONS.star} ${course.rating}</div>
    </div>
    
    <!-- Card body with course info -->
    <div class="course-card-body">
      <p class="instructor">${course.instructor}</p>
      <h3>${course.title}</h3>
      <span class="category-tag">${course.category}</span>
      
      <!-- Footer with price and details button -->
      <div class="course-card-footer">
        <span class="price">$${course.price}</span>
        <a href="detail.html?id=${course.id}" class="btn btn-primary btn-sm">Details</a>
      </div>
    </div>
  </div>`;
}

function renderCourseCardSmall(course, progress) {
  return `
  <a href="detail.html?id=${course.id}" class="course-card-small">
    <img src="${course.image}" alt="${course.title}" loading="lazy">
    <div class="course-card-small-content">
      <p class="instructor">${course.instructor}</p>
      <h4>${course.title}</h4>
      <span class="category-tag">${course.category}</span>
      ${progress !== undefined ? `
        <div class="progress-bar">
          <div class="progress-bar-fill" style="width:${progress}%"></div>
        </div>
      ` : ''}
    </div>
  </a>`;
}
