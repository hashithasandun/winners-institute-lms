// Data
const courses = [
    // O/L Courses
    { id: 1, level: 'ol', title: 'Mathematics (O/L)', teacher: 'Menaka Aroshan', price: 'Rs. 2,000/mo', icon: 'fa-calculator', color: '#3042A2' },
    { id: 2, level: 'ol', title: 'Science (O/L)', teacher: 'Menaka Aroshan', price: 'Rs. 2,000/mo', icon: 'fa-flask', color: '#E87A31' },
    { id: 3, level: 'ol', title: 'English (O/L)', teacher: 'Dasun Mandalawatthe', price: 'Rs. 1,500/mo', icon: 'fa-language', color: '#4A5CBF' },
    { id: 4, level: 'ol', title: 'Sinhala (O/L)', teacher: 'Akila Hamuduruwo', price: 'Rs. 1,500/mo', icon: 'fa-om', color: '#CF6824' },
    
    // A/L Courses
    { id: 5, level: 'al', title: 'ICT (A/L)', teacher: 'M.D.M. Pushpakuara', price: 'Rs. 3,500/mo', icon: 'fa-laptop-code', color: '#3042A2' },
    { id: 6, level: 'al', title: 'Engineering Tech (A/L)', teacher: 'Sulakshana Baduge', price: 'Rs. 3,500/mo', icon: 'fa-gear', color: '#E87A31' },
    { id: 7, level: 'al', title: 'Combined Mathematics (A/L)', teacher: 'Menaka Aroshan', price: 'Rs. 3,500/mo', icon: 'fa-square-root-variable', color: '#4A5CBF' },
    { id: 8, level: 'al', title: 'Business Studies (A/L)', teacher: 'Amila Rathnayake', price: 'Rs. 2,500/mo', icon: 'fa-briefcase', color: '#CF6824' }
];

// Document Ready
document.addEventListener('DOMContentLoaded', () => {
    // Initial Render - load O/L courses by default
    const grid = document.getElementById('coursesGrid');
    if(grid) {
        renderCourses('ol');
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if(nav) {
            if (window.scrollY > 50) {
                nav.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            } else {
                nav.style.boxShadow = 'none';
            }
        }
    });

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('authModal');
        if (modal && e.target === modal) {
            closeAuthModal();
        }
    });
});

// Render Courses
function renderCourses(level) {
    const grid = document.getElementById('coursesGrid');
    if(!grid) return;
    grid.innerHTML = '';
    
    const filteredCourses = courses.filter(course => course.level === level);
    
    filteredCourses.forEach(course => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
            <div class="course-img" style="background-color: ${course.color}15; color: ${course.color}">
                <i class="fa-solid ${course.icon}"></i>
                
            </div>
            <div class="course-content">
                <h3>${course.title}</h3>
                <div class="teacher-name">
                    <i class="fa-solid fa-chalkboard-user"></i>
                    ${course.teacher}
                </div>
                <div class="course-footer">
                    <span class="course-price">${course.price}</span>
                    <button class="btn btn-primary" style="padding: 0.5rem 1rem;">Enroll Now</button>
                </div>
            </div>
        `;
        // To append badge safely, we use position absolute inside course-img
        const badge = document.createElement('span');
        badge.className = 'ol-badge';
        badge.innerText = level === 'ol' ? 'O/L' : 'A/L';
        card.querySelector('.course-img').appendChild(badge);
        
        grid.appendChild(card);
    });
}

// Tab Switching
function filterCourses(level, event) {
    // Update active button
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    if(event && event.target) {
        event.target.classList.add('active');
    }
    
    // Add fade out effect
    const grid = document.getElementById('coursesGrid');
    if(!grid) return;
    grid.style.opacity = '0';
    
    setTimeout(() => {
        renderCourses(level);
        grid.style.transition = 'opacity 0.3s ease-in';
        grid.style.opacity = '1';
    }, 200);
}

// Modal Functions
function openLoginModal() {
    document.getElementById('authModal').classList.add('active');
    toggleAuth('login');
}

function openRegisterModal() {
    document.getElementById('authModal').classList.add('active');
    toggleAuth('register');
}

function closeAuthModal() {
    document.getElementById('authModal').classList.remove('active');
}

function toggleAuth(type) {
    if (type === 'login') {
        document.getElementById('loginForm').classList.remove('hidden');
        document.getElementById('registerForm').classList.add('hidden');
    } else {
        document.getElementById('loginForm').classList.add('hidden');
        document.getElementById('registerForm').classList.remove('hidden');
    }
}

function simulateLogin(event) {
    if(event) event.preventDefault();
    
    const btn = event.target.querySelector('button[type="submit"]');
    if(!btn) return;
    
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        closeAuthModal();
        
        // Change Navbar
        document.querySelector('.nav-auth').innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem; cursor: pointer;" onclick="showDashboard()">
                <div style="text-align: right;">
                    <div style="font-weight: 600; font-size: 0.875rem;">Student Name</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">Student Dashboard</div>
                </div>
                <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--primary-color); color: white; display: flex; align-items: center; justify-content: center; font-weight: bold;">
                    S
                </div>
            </div>
        `;
        showDashboard();
    }, 1500);
}

// Navigation Functions
function showDashboard() {
    // Hide main landing sections
    document.getElementById('home').classList.add('hidden');
    document.getElementById('features').classList.add('hidden');
    document.getElementById('courses').classList.add('hidden');
    document.getElementById('videoView').classList.add('hidden');
    
    // Show Dashboard
    const dashboard = document.getElementById('dashboard');
    dashboard.classList.remove('hidden');
    
    // Populate Enrolled Courses
    populateDashboard();
    window.scrollTo(0, 0);
}

function openVideoView() {
    document.getElementById('dashboard').classList.add('hidden');
    document.getElementById('videoView').classList.remove('hidden');
    window.scrollTo(0, 0);
}

function populateDashboard() {
    const list = document.getElementById('enrolledList');
    if (!list) return;
    list.innerHTML = `
        <div class="enrolled-item">
            <div class="enrolled-info">
                <h4>Mathematics (O/L)</h4>
                <p style="font-size: 0.875rem; margin-bottom: 0;">Menaka Aroshan</p>
                <div class="progress-bar-container">
                    <div class="progress-bar" style="width: 65%;"></div>
                </div>
            </div>
            <button class="btn btn-outline" onclick="openVideoView()">Resume</button>
        </div>
        <div class="enrolled-item">
            <div class="enrolled-info">
                <h4>ICT (A/L)</h4>
                <p style="font-size: 0.875rem; margin-bottom: 0;">M.D.M. Pushpakuara</p>
                <div class="progress-bar-container">
                    <div class="progress-bar" style="width: 30%;"></div>
                </div>
            </div>
            <button class="btn btn-outline" onclick="openVideoView()">Resume</button>
        </div>
        <div class="enrolled-item">
            <div class="enrolled-info">
                <h4>Business Studies (A/L)</h4>
                <p style="font-size: 0.875rem; margin-bottom: 0;">Amila Rathnayake</p>
                <div class="progress-bar-container">
                    <div class="progress-bar" style="width: 85%;"></div>
                </div>
            </div>
            <button class="btn btn-outline" onclick="openVideoView()">Resume</button>
        </div>
    `;
}
