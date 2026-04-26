// Data
const primaryGrades = ['grade6', 'grade7', 'grade8', 'grade9'];
const olGrades = ['grade10', 'grade11'];
const gradeNames = {'grade6':'Grade 6', 'grade7':'Grade 7', 'grade8':'Grade 8', 'grade9':'Grade 9', 'grade10':'Grade 10', 'grade11':'Grade 11', 'al': 'A/L'};

const commonSubjects = [
    { id: 'math', name: 'Mathematics', icon: 'fa-calculator', color: '#3042A2', teacher: 'Menaka Aroshan', price: 'Rs. 1,500/mo' },
    { id: 'science', name: 'Science', icon: 'fa-flask', color: '#E87A31', teacher: 'Kamal Perera', price: 'Rs. 1,500/mo' },
    { id: 'english', name: 'English', icon: 'fa-language', color: '#4A5CBF', teacher: 'Dasun Mandalawatthe', price: 'Rs. 1,500/mo' },
    { id: 'sinhala', name: 'Sinhala', icon: 'fa-om', color: '#CF6824', teacher: 'Akila Hamuduruwo', price: 'Rs. 1,000/mo' },
];

const primarySpecific = [
    { id: 'history', name: 'History', icon: 'fa-monument', color: '#8B4513', teacher: 'Nimal Sir', price: 'Rs. 1,000/mo' },
    { id: 'buddhism', name: 'Buddhism', icon: 'fa-dharmachakra', color: '#FFD700', teacher: 'Ven. Rahula Thero', price: 'Rs. 1,000/mo' },
    { id: 'tamil', name: 'Tamil', icon: 'fa-spell-check', color: '#FF69B4', teacher: 'Sivakumaran Sir', price: 'Rs. 1,000/mo' }
];

const olSpecific = [
    { id: 'ict', name: 'ICT', icon: 'fa-laptop-code', color: '#10B981', teacher: 'M.D.M. Pushpakuara', price: 'Rs. 2,000/mo' },
    { id: 'business', name: 'Business Studies', icon: 'fa-briefcase', color: '#CF6824', teacher: 'Amila Rathnayake', price: 'Rs. 2,500/mo' }
];

let courses = [];

// Generate primary grade courses
primaryGrades.forEach(g => {
    [...commonSubjects, ...primarySpecific].forEach(sub => {
        courses.push({
            id: `${g}_${sub.id}`,
            level: g,
            subject: sub.id,
            title: `${sub.name} (${gradeNames[g]})`,
            teacher: sub.teacher,
            price: sub.price,
            icon: sub.icon,
            color: sub.color,
            badge: gradeNames[g]
        });
    });
});

// Generate O/L courses
olGrades.forEach(g => {
    [...commonSubjects, ...olSpecific].forEach(sub => {
        courses.push({
            id: `${g}_${sub.id}`,
            level: g,
            subject: sub.id,
            title: `${sub.name} (${gradeNames[g]})`,
            teacher: sub.teacher,
            price: sub.price,
            icon: sub.icon,
            color: sub.color,
            badge: gradeNames[g]
        });
    });
});

// A/L Courses
courses.push(
    { id: 'al_ict', level: 'al', subject: 'ict', title: 'ICT (A/L)', teacher: 'M.D.M. Pushpakuara', price: 'Rs. 3,500/mo', icon: 'fa-laptop-code', color: '#3042A2', badge: 'A/L' },
    { id: 'al_eng', level: 'al', subject: 'science', title: 'Engineering Tech (A/L)', teacher: 'Sulakshana Baduge', price: 'Rs. 3,500/mo', icon: 'fa-gear', color: '#E87A31', badge: 'A/L' },
    { id: 'al_math', level: 'al', subject: 'math', title: 'Combined Mathematics (A/L)', teacher: 'Menaka Aroshan', price: 'Rs. 3,500/mo', icon: 'fa-square-root-variable', color: '#4A5CBF', badge: 'A/L' },
    { id: 'al_biz', level: 'al', subject: 'business', title: 'Business Studies (A/L)', teacher: 'Amila Rathnayake', price: 'Rs. 2,500/mo', icon: 'fa-briefcase', color: '#CF6824', badge: 'A/L' }
);

// State
let currentLevel = 'grade6';
let currentSubject = 'all';

// Document Ready
document.addEventListener('DOMContentLoaded', () => {
    // Initial Render - load Grade 6 courses by default
    const grid = document.getElementById('coursesGrid');
    if(grid) {
        renderCourses();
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
function renderCourses() {
    const grid = document.getElementById('coursesGrid');
    if(!grid) return;
    grid.innerHTML = '';
    
    const filteredCourses = courses.filter(course => {
        const matchLevel = course.level === currentLevel;
        const matchSubject = currentSubject === 'all' || course.subject === currentSubject;
        return matchLevel && matchSubject;
    });
    
    if (filteredCourses.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--text-muted); font-size: 1.2rem;">No subjects found for this selection.</div>';
        return;
    }
    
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
                    <button class="btn btn-primary btn-pulse" style="padding: 0.5rem 1rem;">Enroll Now</button>
                </div>
            </div>
        `;
        // To append badge safely, we use position absolute inside course-img
        const badge = document.createElement('span');
        badge.className = 'ol-badge';
        badge.innerText = course.badge;
        card.querySelector('.course-img').appendChild(badge);
        
        grid.appendChild(card);
    });
}

// Tab Switching
function filterCourses(level, event) {
    currentLevel = level;
    // Update active button
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    if(event && event.target) {
        event.target.classList.add('active');
    }
    
    // Reset subject filter or apply current one
    const grid = document.getElementById('coursesGrid');
    if(!grid) return;
    grid.style.opacity = '0';
    
    setTimeout(() => {
        renderCourses();
        grid.style.transition = 'opacity 0.3s ease-in';
        grid.style.opacity = '1';
    }, 200);
}

// Subject Filtering
function applySubjectFilter() {
    const select = document.getElementById('subjectSelect');
    if(select) {
        currentSubject = select.value;
        const grid = document.getElementById('coursesGrid');
        if(!grid) return;
        grid.style.opacity = '0';
        
        setTimeout(() => {
            renderCourses();
            grid.style.transition = 'opacity 0.3s ease-in';
            grid.style.opacity = '1';
        }, 200);
    }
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

window.onload = () => {
    const body = document.querySelector('body');
    body.style.opacity = '0';
    body.style.transition = 'opacity 0.6s ease-in-out';
    
    setTimeout(() => {
        body.style.opacity = '1';
    }, 100);
};
