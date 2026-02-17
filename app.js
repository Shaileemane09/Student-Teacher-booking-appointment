// ============================================
// EduConnect - Student-Teacher Appointment System
// Vanilla HTML/CSS/JS Version
// ============================================

// ============================================
// SVG Icons
// ============================================
const Icons = {
  graduationCap: `<svg class="icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>`,
  bookOpen: `<svg class="icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  shield: `<svg class="icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>`,
  arrowLeft: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
  user: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  mail: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  lock: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  calendar: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  clock: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  bookOpenSmall: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  messageSquare: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  logout: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`,
  trash: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
  checkCircle: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  xCircle: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>`,
  calendarLarge: `<svg class="icon-4xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  checkCircleLarge: `<svg class="icon-4xl" style="color: var(--green-500);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  calendarHeader: `<svg class="icon-2xl" style="color: var(--indigo-600);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  bookOpenHeader: `<svg class="icon-2xl" style="color: var(--purple-600);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
};

// ============================================
// State Management
// ============================================
const State = {
  currentUser: null,
  selectedRole: null,
  appointments: [],

  init() {
    // Initialize admin account if not exists
    const usersData = localStorage.getItem("users");
    if (!usersData) {
      const adminUser = {
        id: "admin-1",
        name: "Admin",
        email: "admin@educonnect.com",
        password: "admin123",
        role: "admin",
        approved: true,
      };
      localStorage.setItem("users", JSON.stringify([adminUser]));
    }

    // Load current user
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      this.currentUser = JSON.parse(savedUser);
    }

    // Load appointments
    const savedAppointments = localStorage.getItem("appointments");
    if (savedAppointments) {
      this.appointments = JSON.parse(savedAppointments);
    }
  },

  saveAppointments() {
    localStorage.setItem("appointments", JSON.stringify(this.appointments));
  },

  getUsers() {
    const usersData = localStorage.getItem("users");
    return usersData ? JSON.parse(usersData) : [];
  },

  saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
  },

  login(email, password) {
    const users = this.getUsers();
    const foundUser = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (!foundUser) {
      alert("Invalid email or password");
      return false;
    }

    if (foundUser.role === "teacher" && foundUser.approved !== true) {
      alert(
        "Your teacher account is pending approval. Please contact the administrator.",
      );
      return false;
    }

    const { password: _, ...userWithoutPassword } = foundUser;
    this.currentUser = userWithoutPassword;
    localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword));
    return true;
  },

  register(userData) {
    const users = this.getUsers();

    if (users.some((u) => u.email === userData.email)) {
      alert("Email already exists!");
      return false;
    }

    const newUser = {
      ...userData,
      id: Date.now().toString(),
      approved:
        userData.role === "student" || userData.role === "admin" ? true : false,
    };

    users.push(newUser);
    this.saveUsers(users);

    if (userData.role === "student" || userData.role === "admin") {
      const { password: _, ...userWithoutPassword } = newUser;
      this.currentUser = userWithoutPassword;
      localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword));
    }

    return true;
  },

  logout() {
    this.currentUser = null;
    this.selectedRole = null;
    localStorage.removeItem("currentUser");
  },

  addAppointment(appointment) {
    const newAppointment = {
      ...appointment,
      id: Date.now().toString(),
      studentId: this.currentUser?.id,
    };
    this.appointments.push(newAppointment);
    this.saveAppointments();
    return newAppointment;
  },

  cancelAppointment(id) {
    this.appointments = this.appointments.filter((apt) => apt.id !== id);
    this.saveAppointments();
  },

  getApprovedTeachers() {
    const users = this.getUsers();
    return users
      .filter((u) => u.role === "teacher" && u.approved)
      .map((t) => ({ name: t.name, subject: t.subject || "General" }));
  },

  getPendingTeachers() {
    const users = this.getUsers();
    return users.filter((u) => u.role === "teacher" && !u.approved);
  },

  approveTeacher(teacherId) {
    const users = this.getUsers();
    const updatedUsers = users.map((user) =>
      user.id === teacherId ? { ...user, approved: true } : user,
    );
    this.saveUsers(updatedUsers);
  },

  rejectTeacher(teacherId) {
    const users = this.getUsers();
    const updatedUsers = users.filter((user) => user.id !== teacherId);
    this.saveUsers(updatedUsers);
  },

  getUserAppointments() {
    if (this.currentUser?.role === "student") {
      return this.appointments.filter(
        (apt) => apt.studentId === this.currentUser.id,
      );
    } else if (this.currentUser?.role === "teacher") {
      return this.appointments.filter(
        (apt) => apt.teacher === this.currentUser.name,
      );
    }
    return this.appointments;
  },
};

// ============================================
// Helper Functions
// ============================================
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getTodayString() {
  return new Date().toISOString().split("T")[0];
}

function isUpcoming(appointment) {
  const aptDate = new Date(`${appointment.date} ${appointment.time}`);
  return aptDate >= new Date();
}

function isTodayAppointment(appointment) {
  const aptDate = new Date(appointment.date);
  const today = new Date();
  return aptDate.toDateString() === today.toDateString();
}

// ============================================
// Render Functions
// ============================================
function render() {
  const app = document.getElementById("app");

  if (State.currentUser) {
    if (State.currentUser.role === "admin") {
      app.innerHTML = renderAdminPanel();
    } else if (State.currentUser.role === "teacher") {
      app.innerHTML = renderTeacherDashboard();
    } else {
      app.innerHTML = renderStudentDashboard();
    }
  } else if (State.selectedRole === "student") {
    app.innerHTML = renderStudentAuth();
  } else if (State.selectedRole === "teacher") {
    app.innerHTML = renderTeacherAuth();
  } else if (State.selectedRole === "admin") {
    app.innerHTML = renderAdminAuth();
  } else {
    app.innerHTML = renderLandingPage();
  }

  attachEventListeners();
}

function renderLandingPage() {
  return `
    <div class="min-h-screen bg-gradient-landing flex items-center justify-center px-4 py-8">
      <div class="max-w-4xl w-full">
        <div class="text-center mb-12">
          <h1 class="text-5xl text-indigo-900 mb-4">Welcome to EduConnect</h1>
          <p class="text-xl text-gray-600">Student-Teacher Appointment System</p>
        </div>
        
        <div class="grid grid-cols-2 gap-6">
          <!-- Student Card -->
          <button class="role-card" data-role="student">
            <div class="role-icon role-icon-blue">
              ${Icons.graduationCap}
            </div>
            <h2 class="text-2xl text-indigo-900 mb-3">I'm a Student</h2>
            <p class="text-gray-600 mb-6">
              Book appointments with teachers, manage your schedule, and get the help you need
            </p>
            <span class="role-badge role-badge-blue">Continue as Student</span>
          </button>
          
          <!-- Teacher Card -->
          <button class="role-card" data-role="teacher">
            <div class="role-icon role-icon-purple">
              ${Icons.bookOpen}
            </div>
            <h2 class="text-2xl text-indigo-900 mb-3">I'm a Teacher</h2>
            <p class="text-gray-600 mb-6">
              Manage your appointments, view student bookings, and organize your teaching schedule
            </p>
            <span class="role-badge role-badge-purple">Continue as Teacher</span>
          </button>
        </div>
        
        <div class="text-center mt-8">
          <button class="btn btn-link" data-role="admin">
            ${Icons.shield}
            <span style="margin-left: 0.5rem;">Admin Login</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderStudentAuth() {
  const isLogin = !document.getElementById("app").dataset.register;

  return `
    <div class="min-h-screen bg-gradient-blue flex items-center justify-center px-4 py-8">
      <div class="max-w-md w-full">
        <button class="btn-back" id="backBtn">
          ${Icons.arrowLeft}
          Back to home
        </button>
        
        <div class="card">
          <div class="text-center mb-8">
            <div class="auth-icon-wrapper auth-icon-wrapper-blue">
              ${Icons.user}
            </div>
            <h2 class="text-2xl text-indigo-900 mb-2" id="authTitle">Student Login</h2>
            <p class="text-gray-600" id="authSubtitle">Welcome back! Please login to continue</p>
          </div>
          
          <form id="authForm" class="space-y-4">
            <div class="form-group hidden" id="nameGroup">
              <label class="form-label">
                ${Icons.user}
                Full Name
              </label>
              <input type="text" class="form-input" id="nameInput" placeholder="Enter your full name">
            </div>
            
            <div class="form-group">
              <label class="form-label">
                ${Icons.mail}
                Email Address
              </label>
              <input type="email" class="form-input" id="emailInput" placeholder="Enter your email" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">
                ${Icons.lock}
                Password
              </label>
              <input type="password" class="form-input" id="passwordInput" placeholder="Enter your password" required>
            </div>
            
            <div class="form-group hidden" id="confirmPasswordGroup">
              <label class="form-label">
                ${Icons.lock}
                Confirm Password
              </label>
              <input type="password" class="form-input" id="confirmPasswordInput" placeholder="Confirm your password">
            </div>
            
            <button type="submit" class="btn btn-primary-blue w-full" id="submitBtn">Login</button>
          </form>
          
          <div class="text-center mt-6">
            <button class="btn btn-text-blue" id="toggleAuthMode">
              Don't have an account? Register
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderTeacherAuth() {
  const subjects = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "English Literature",
    "Computer Science",
    "History",
    "Geography",
    "Economics",
    "Art & Design",
  ];

  return `
    <div class="min-h-screen bg-gradient-purple flex items-center justify-center px-4 py-8">
      <div class="max-w-md w-full">
        <button class="btn-back" id="backBtn">
          ${Icons.arrowLeft}
          Back to home
        </button>
        
        <div class="card">
          <div class="text-center mb-8">
            <div class="auth-icon-wrapper auth-icon-wrapper-purple">
              ${Icons.bookOpen}
            </div>
            <h2 class="text-2xl text-indigo-900 mb-2" id="authTitle">Teacher Login</h2>
            <p class="text-gray-600" id="authSubtitle">Welcome back! Please login to continue</p>
          </div>
          
          <form id="authForm" class="space-y-4">
            <div class="form-group hidden" id="nameGroup">
              <label class="form-label">
                ${Icons.user}
                Full Name
              </label>
              <input type="text" class="form-input" id="nameInput" placeholder="Enter your full name">
            </div>
            
            <div class="form-group">
              <label class="form-label">
                ${Icons.mail}
                Email Address
              </label>
              <input type="email" class="form-input" id="emailInput" placeholder="Enter your email" required>
            </div>
            
            <div class="form-group hidden" id="subjectGroup">
              <label class="form-label">
                ${Icons.bookOpenSmall}
                Subject
              </label>
              <select class="form-select" id="subjectInput">
                <option value="">Select your subject...</option>
                ${subjects.map((s) => `<option value="${s}">${s}</option>`).join("")}
              </select>
            </div>
            
            <div class="form-group">
              <label class="form-label">
                ${Icons.lock}
                Password
              </label>
              <input type="password" class="form-input" id="passwordInput" placeholder="Enter your password" required>
            </div>
            
            <div class="form-group hidden" id="confirmPasswordGroup">
              <label class="form-label">
                ${Icons.lock}
                Confirm Password
              </label>
              <input type="password" class="form-input" id="confirmPasswordInput" placeholder="Confirm your password">
            </div>
            
            <div class="alert alert-warning hidden" id="approvalWarning">
              ⚠️ Your account will require admin approval before you can login
            </div>
            
            <button type="submit" class="btn btn-primary-purple w-full" id="submitBtn">Login</button>
          </form>
          
          <div class="text-center mt-6">
            <button class="btn btn-text-purple" id="toggleAuthMode">
              Don't have an account? Register
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderAdminAuth() {
  return `
    <div class="min-h-screen bg-gradient-slate flex items-center justify-center px-4 py-8">
      <div class="max-w-md w-full">
        <button class="btn-back" id="backBtn">
          ${Icons.arrowLeft}
          Back to home
        </button>
        
        <div class="card">
          <div class="text-center mb-8">
            <div class="auth-icon-wrapper auth-icon-wrapper-slate">
              ${Icons.shield}
            </div>
            <h2 class="text-2xl text-indigo-900 mb-2">Admin Login</h2>
            <p class="text-gray-600">Enter your admin credentials</p>
            <div class="alert alert-info mt-4">
              Default credentials:<br>
              Email: <strong>admin@educonnect.com</strong><br>
              Password: <strong>admin123</strong>
            </div>
          </div>
          
          <form id="authForm" class="space-y-4">
            <div class="form-group">
              <label class="form-label">
                ${Icons.mail}
                Email Address
              </label>
              <input type="email" class="form-input" id="emailInput" placeholder="Enter admin email" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">
                ${Icons.lock}
                Password
              </label>
              <input type="password" class="form-input" id="passwordInput" placeholder="Enter admin password" required>
            </div>
            
            <button type="submit" class="btn btn-primary-slate w-full">Login as Admin</button>
          </form>
        </div>
      </div>
    </div>
  `;
}

function renderStudentDashboard() {
  const appointments = State.getUserAppointments();
  const teachers = State.getApprovedTeachers();
  const upcomingAppointments = appointments.filter(isUpcoming);
  const pastAppointments = appointments.filter((apt) => !isUpcoming(apt));

  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
  ];

  return `
    <div class="min-h-screen bg-gradient-blue py-8 px-4">
      <div class="max-w-7xl mx-auto">
        <!-- Header -->
        <div class="flex items-center justify-between mb-8">
          <div class="flex items-center gap-3">
            ${Icons.calendarHeader}
            <div>
              <h1 class="text-4xl text-indigo-900">Student-Teacher Appointment System</h1>
              <p class="text-gray-600 mt-1">Welcome, ${State.currentUser.name}</p>
            </div>
          </div>
          <button class="btn btn-outline" id="logoutBtn">
            ${Icons.logout}
            Logout
          </button>
        </div>
        
        <!-- Main Content -->
        <div class="grid grid-cols-2 gap-6">
          <!-- Booking Form -->
          <div class="card-lg">
            <h2 class="text-2xl text-indigo-900 mb-6">Book an Appointment</h2>
            
            <form id="bookingForm" class="space-y-4">
              <div class="form-group">
                <label class="form-label">
                  ${Icons.bookOpenSmall}
                  Select Teacher *
                </label>
                <select class="form-select" id="teacherSelect" required>
                  <option value="">Choose a teacher...</option>
                  ${teachers.map((t) => `<option value="${t.name}" data-subject="${t.subject}">${t.name} - ${t.subject}</option>`).join("")}
                </select>
              </div>
              
              <div class="form-group hidden" id="subjectDisplay">
                <label class="form-label">Subject</label>
                <input type="text" class="form-input" id="subjectField" disabled>
              </div>
              
              <div class="form-group">
                <label class="form-label">
                  ${Icons.calendar}
                  Date *
                </label>
                <input type="date" class="form-input" id="dateInput" min="${getTodayString()}" required>
              </div>
              
              <div class="form-group">
                <label class="form-label">
                  ${Icons.clock}
                  Time Slot *
                </label>
                <select class="form-select" id="timeSelect" required>
                  <option value="">Choose a time slot...</option>
                  ${timeSlots.map((t) => `<option value="${t}">${t}</option>`).join("")}
                </select>
              </div>
              
              <div class="form-group">
                <label class="form-label">
                  ${Icons.messageSquare}
                  Additional Notes
                </label>
                <textarea class="form-textarea" id="notesInput" placeholder="Any specific topics or questions..."></textarea>
              </div>
              
              <button type="submit" class="btn btn-primary-indigo w-full">Book Appointment</button>
            </form>
          </div>
          
          <!-- Appointments List -->
          <div class="card-lg">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-2xl text-indigo-900">Your Appointments</h2>
              <span class="appointment-badge appointment-badge-indigo">${upcomingAppointments.length} Upcoming</span>
            </div>
            
            ${
              appointments.length === 0
                ? `
              <div class="empty-state">
                ${Icons.calendarLarge}
                <p class="text-gray-500">No appointments booked yet</p>
                <p class="text-gray-400 mt-1 text-sm">Book your first appointment using the form</p>
              </div>
            `
                : `
              <div class="scrollable-list space-y-6">
                ${
                  upcomingAppointments.length > 0
                    ? `
                  <div>
                    <h3 class="text-lg font-medium text-gray-700 mb-3">Upcoming</h3>
                    <div class="space-y-3">
                      ${upcomingAppointments.map((apt) => renderAppointmentCard(apt, false)).join("")}
                    </div>
                  </div>
                `
                    : ""
                }
                
                ${
                  pastAppointments.length > 0
                    ? `
                  <div>
                    <h3 class="text-lg font-medium text-gray-700 mb-3">Past Appointments</h3>
                    <div class="space-y-3">
                      ${pastAppointments.map((apt) => renderAppointmentCard(apt, true)).join("")}
                    </div>
                  </div>
                `
                    : ""
                }
              </div>
            `
            }
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderAppointmentCard(appointment, isPast) {
  return `
    <div class="appointment-card ${isPast ? "appointment-card-past" : ""}">
      <div class="flex justify-between items-start mb-3">
        <div class="flex items-center gap-2">
          ${Icons.user}
          <span class="${isPast ? "text-gray-700" : "text-gray-900"} font-medium">${appointment.studentName}</span>
        </div>
        <button class="btn-icon btn-icon-danger" data-cancel="${appointment.id}" data-name="${appointment.studentName}" title="Cancel appointment">
          ${Icons.trash}
        </button>
      </div>
      
      <div class="space-y-2">
        <div class="flex items-center gap-2 text-gray-700">
          ${Icons.mail}
          <span class="text-sm">${appointment.studentEmail}</span>
        </div>
        
        <div class="flex items-center gap-2 text-gray-700">
          ${Icons.bookOpenSmall}
          <span class="text-sm">${appointment.teacher}</span>
        </div>
        
        <div class="ml-7 text-sm text-gray-600">${appointment.subject}</div>
        
        <div class="flex items-center gap-4 mt-3">
          <div class="appointment-time text-indigo-700">
            ${Icons.calendar}
            <span>${formatDate(appointment.date)}</span>
          </div>
          <div class="appointment-time text-indigo-700">
            ${Icons.clock}
            <span>${appointment.time}</span>
          </div>
        </div>
        
        ${
          appointment.notes
            ? `
          <div class="mt-3 pt-3 border-t border-indigo">
            <p class="text-gray-600 text-sm italic">"${appointment.notes}"</p>
          </div>
        `
            : ""
        }
      </div>
    </div>
  `;
}

function renderTeacherDashboard() {
  const appointments = State.getUserAppointments();
  const upcomingAppointments = appointments.filter(isUpcoming).sort((a, b) => {
    const dateA = new Date(`${a.date} ${a.time}`);
    const dateB = new Date(`${b.date} ${b.time}`);
    return dateA.getTime() - dateB.getTime();
  });
  const todayAppointments = upcomingAppointments.filter(isTodayAppointment);

  return `
    <div class="min-h-screen bg-gradient-purple py-8 px-4">
      <div class="max-w-7xl mx-auto">
        <!-- Header -->
        <div class="flex items-center justify-between mb-8">
          <div class="flex items-center gap-3">
            ${Icons.bookOpenHeader}
            <div>
              <h1 class="text-4xl text-indigo-900">Teacher Dashboard</h1>
              <p class="text-gray-600 mt-1">Manage your appointments</p>
            </div>
          </div>
          <button class="btn btn-outline" id="logoutBtn">
            ${Icons.logout}
            Logout
          </button>
        </div>
        
        <!-- Stats Cards -->
        <div class="grid grid-cols-3 gap-6 mb-8">
          <div class="stat-card">
            <div class="stat-icon stat-icon-blue">
              ${Icons.calendar}
            </div>
            <div>
              <p class="text-gray-600 text-sm">Total Appointments</p>
              <p class="text-2xl font-semibold text-gray-900">${appointments.length}</p>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon stat-icon-green">
              ${Icons.clock}
            </div>
            <div>
              <p class="text-gray-600 text-sm">Today's Appointments</p>
              <p class="text-2xl font-semibold text-gray-900">${todayAppointments.length}</p>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon stat-icon-purple">
              ${Icons.user}
            </div>
            <div>
              <p class="text-gray-600 text-sm">Upcoming</p>
              <p class="text-2xl font-semibold text-gray-900">${upcomingAppointments.length}</p>
            </div>
          </div>
        </div>
        
        <!-- Appointments List -->
        <div class="card-lg">
          <h2 class="text-2xl text-indigo-900 mb-6">Appointment Schedule</h2>
          
          ${
            appointments.length === 0
              ? `
            <div class="empty-state">
              ${Icons.calendarLarge}
              <p class="text-gray-500">No appointments scheduled</p>
            </div>
          `
              : `
            <div class="scrollable-list space-y-4">
              ${upcomingAppointments.map((apt) => renderTeacherAppointmentCard(apt)).join("")}
            </div>
          `
          }
        </div>
      </div>
    </div>
  `;
}

function renderTeacherAppointmentCard(appointment) {
  return `
    <div class="appointment-card appointment-card-purple">
      <div class="flex items-start justify-between mb-3">
        <div class="flex items-center gap-2">
          ${Icons.user}
          <span class="font-medium text-gray-900">${appointment.studentName}</span>
        </div>
        <span class="appointment-badge appointment-badge-purple">
          ${Icons.calendar}
          ${formatDate(appointment.date)}
        </span>
      </div>
      
      <div class="space-y-2 ml-7">
        <div class="flex items-center gap-2 text-gray-700">
          ${Icons.mail}
          <span class="text-sm">${appointment.studentEmail}</span>
        </div>
        
        <div class="flex items-center gap-2 text-gray-700">
          ${Icons.bookOpenSmall}
          <span class="text-sm">${appointment.subject}</span>
        </div>
        
        <div class="appointment-time text-purple-700" style="display: inline-flex;">
          ${Icons.clock}
          <span>${appointment.time}</span>
        </div>
        
        ${
          appointment.notes
            ? `
          <div class="mt-3 pt-3 border-t" style="border-color: var(--purple-200);">
            <p class="text-gray-700">
              <span class="text-sm">Notes: </span>
              <span class="text-sm italic text-gray-600">"${appointment.notes}"</span>
            </p>
          </div>
        `
            : ""
        }
      </div>
    </div>
  `;
}

function renderAdminPanel() {
  const pendingTeachers = State.getPendingTeachers();

  return `
    <div class="min-h-screen bg-gradient-slate py-8 px-4">
      <div class="max-w-4xl mx-auto">
        <!-- Header -->
        <div class="flex items-center justify-between mb-8">
          <div>
            <h1 class="text-4xl text-indigo-900">Admin Panel</h1>
            <p class="text-gray-600 mt-1">Welcome, ${State.currentUser.name}</p>
          </div>
          <button class="btn btn-outline" id="logoutBtn">
            ${Icons.logout}
            Logout
          </button>
        </div>
        
        <div class="card">
          <h2 class="text-2xl text-indigo-900 mb-6">Teacher Approvals</h2>
          
          ${
            pendingTeachers.length === 0
              ? `
            <div class="empty-state">
              ${Icons.checkCircleLarge}
              <p class="text-gray-600">No pending teacher approvals</p>
            </div>
          `
              : `
            <div class="space-y-4">
              ${pendingTeachers
                .map(
                  (teacher) => `
                <div class="teacher-card">
                  <div class="flex items-start justify-between">
                    <div class="flex-1">
                      <div class="flex items-center gap-2 mb-3">
                        ${Icons.user}
                        <h3 class="font-semibold text-gray-900">${teacher.name}</h3>
                      </div>
                      
                      <div class="space-y-2 ml-7">
                        <div class="flex items-center gap-2 text-gray-600">
                          ${Icons.mail}
                          <span class="text-sm">${teacher.email}</span>
                        </div>
                        
                        <div class="flex items-center gap-2 text-gray-600">
                          ${Icons.bookOpenSmall}
                          <span class="text-sm">${teacher.subject || "Not specified"}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div class="flex gap-2 ml-4">
                      <button class="btn btn-success" data-approve="${teacher.id}">
                        ${Icons.checkCircle}
                        Approve
                      </button>
                      <button class="btn btn-danger" data-reject="${teacher.id}">
                        ${Icons.xCircle}
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              `,
                )
                .join("")}
            </div>
          `
          }
        </div>
      </div>
    </div>
  `;
}

// ============================================
// Event Handlers
// ============================================
function attachEventListeners() {
  // Role selection (Landing Page)
  document.querySelectorAll("[data-role]").forEach((btn) => {
    btn.addEventListener("click", () => {
      State.selectedRole = btn.dataset.role;
      render();
    });
  });

  // Back button
  const backBtn = document.getElementById("backBtn");
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      State.selectedRole = null;
      render();
    });
  }

  // Auth form toggle
  const toggleAuthMode = document.getElementById("toggleAuthMode");
  if (toggleAuthMode) {
    toggleAuthMode.addEventListener("click", () => {
      const isCurrentlyLogin = document
        .getElementById("nameGroup")
        .classList.contains("hidden");
      toggleAuthFormMode(!isCurrentlyLogin);
    });
  }

  // Auth form submission
  const authForm = document.getElementById("authForm");
  if (authForm) {
    authForm.addEventListener("submit", handleAuthSubmit);
  }

  // Logout
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to logout?")) {
        State.logout();
        render();
      }
    });
  }

  // Teacher select (for subject auto-fill)
  const teacherSelect = document.getElementById("teacherSelect");
  if (teacherSelect) {
    teacherSelect.addEventListener("change", (e) => {
      const option = e.target.selectedOptions[0];
      const subjectDisplay = document.getElementById("subjectDisplay");
      const subjectField = document.getElementById("subjectField");

      if (option && option.dataset.subject) {
        subjectField.value = option.dataset.subject;
        subjectDisplay.classList.remove("hidden");
      } else {
        subjectDisplay.classList.add("hidden");
      }
    });
  }

  // Booking form
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", handleBookingSubmit);
  }

  // Cancel appointment
  document.querySelectorAll("[data-cancel]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.cancel;
      const name = btn.dataset.name;
      if (
        confirm(`Are you sure you want to cancel the appointment for ${name}?`)
      ) {
        State.cancelAppointment(id);
        render();
      }
    });
  });

  // Approve teacher
  document.querySelectorAll("[data-approve]").forEach((btn) => {
    btn.addEventListener("click", () => {
      State.approveTeacher(btn.dataset.approve);
      alert("Teacher approved successfully!");
      render();
    });
  });

  // Reject teacher
  document.querySelectorAll("[data-reject]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (
        confirm("Are you sure you want to reject this teacher application?")
      ) {
        State.rejectTeacher(btn.dataset.reject);
        alert("Teacher application rejected");
        render();
      }
    });
  });
}

function toggleAuthFormMode(showLogin) {
  const nameGroup = document.getElementById("nameGroup");
  const confirmPasswordGroup = document.getElementById("confirmPasswordGroup");
  const subjectGroup = document.getElementById("subjectGroup");
  const approvalWarning = document.getElementById("approvalWarning");
  const authTitle = document.getElementById("authTitle");
  const authSubtitle = document.getElementById("authSubtitle");
  const submitBtn = document.getElementById("submitBtn");
  const toggleBtn = document.getElementById("toggleAuthMode");

  const isTeacher = State.selectedRole === "teacher";

  if (showLogin) {
    nameGroup.classList.add("hidden");
    confirmPasswordGroup.classList.add("hidden");
    if (subjectGroup) subjectGroup.classList.add("hidden");
    if (approvalWarning) approvalWarning.classList.add("hidden");
    authTitle.textContent = isTeacher ? "Teacher Login" : "Student Login";
    authSubtitle.textContent = "Welcome back! Please login to continue";
    submitBtn.textContent = "Login";
    toggleBtn.textContent = "Don't have an account? Register";
  } else {
    nameGroup.classList.remove("hidden");
    confirmPasswordGroup.classList.remove("hidden");
    if (subjectGroup) subjectGroup.classList.remove("hidden");
    if (approvalWarning) approvalWarning.classList.remove("hidden");
    authTitle.textContent = isTeacher
      ? "Teacher Registration"
      : "Student Registration";
    authSubtitle.textContent = isTeacher
      ? "Register your teacher account"
      : "Create your student account";
    submitBtn.textContent = "Create Account";
    toggleBtn.textContent = "Already have an account? Login";
  }
}

function handleAuthSubmit(e) {
  e.preventDefault();

  const email = document.getElementById("emailInput").value;
  const password = document.getElementById("passwordInput").value;
  const nameGroup = document.getElementById("nameGroup");
  const isLogin = nameGroup ? nameGroup.classList.contains("hidden") : true;

  if (isLogin) {
    const success = State.login(email, password);
    if (success) {
      render();
    }
  } else {
    const name = document.getElementById("nameInput").value;
    const confirmPassword = document.getElementById(
      "confirmPasswordInput",
    ).value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    const userData = {
      name,
      email,
      password,
      role: State.selectedRole,
    };

    // Add subject for teachers
    if (State.selectedRole === "teacher") {
      const subject = document.getElementById("subjectInput").value;
      if (!subject) {
        alert("Please select a subject");
        return;
      }
      userData.subject = subject;
    }

    const success = State.register(userData);

    if (success) {
      if (State.selectedRole === "teacher") {
        alert(
          "Registration successful! Your account is pending approval. Please wait for admin confirmation.",
        );
        toggleAuthFormMode(true);
      } else {
        alert("Registration successful! You are now logged in.");
        render();
      }
    }
  }
}

function handleBookingSubmit(e) {
  e.preventDefault();

  const teacher = document.getElementById("teacherSelect").value;
  const subject = document.getElementById("subjectField")?.value || "";
  const date = document.getElementById("dateInput").value;
  const time = document.getElementById("timeSelect").value;
  const notes = document.getElementById("notesInput").value;

  if (!teacher || !date || !time) {
    alert("Please fill in all required fields");
    return;
  }

  State.addAppointment({
    studentName: State.currentUser.name,
    studentEmail: State.currentUser.email,
    teacher,
    subject,
    date,
    time,
    notes,
  });

  alert("Appointment booked successfully!");
  render();
}

// ============================================
// Initialize
// ============================================
State.init();
render();
