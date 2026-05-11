// Theme Management - Dark Theme Only
let currentTheme = 'dark';

// Apply dark theme on page load
function applyTheme() {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('eduverse_theme', 'dark');
}

// Force navbar theme on page load
function updateNavbarTheme() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.style.background = 'rgba(26, 26, 26, 0.98) !important';
        navbar.style.backdropFilter = 'blur(10px)';
        navbar.style.webkitBackdropFilter = 'blur(10px)';
        navbar.style.setProperty('background', 'rgba(26, 26, 26, 0.98)', 'important');
    }
}

// Initialize dark theme
applyTheme();
updateNavbarTheme();

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
                navbar.style.background = 'rgba(26, 26, 26, 0.99) !important';
                navbar.style.setProperty('background', 'rgba(26, 26, 26, 0.99)', 'important');
            } else {
                navbar.classList.remove('scrolled');
                navbar.style.background = 'rgba(26, 26, 26, 0.98) !important';
                navbar.style.setProperty('background', 'rgba(26, 26, 26, 0.98)', 'important');
            }
        });
        
        // Also set background on page load and periodically
        setInterval(() => {
            if (navbar.classList.contains('scrolled')) {
                navbar.style.background = 'rgba(26, 26, 26, 0.99) !important';
                navbar.style.setProperty('background', 'rgba(26, 26, 26, 0.99)', 'important');
            } else {
                navbar.style.background = 'rgba(26, 26, 26, 0.98) !important';
                navbar.style.setProperty('background', 'rgba(26, 26, 26, 0.98)', 'important');
            }
        }, 100);
    }

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }));
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
});

// Password toggle functionality
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
        button.setAttribute('aria-label', 'Hide password');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
        button.setAttribute('aria-label', 'Show password');
    }
}

// Form validation and submission
function setupFormHandling() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
}

// Clear all error and success messages
function clearMessages() {
    const errorMessages = document.querySelectorAll('.error-message');
    const successMessages = document.querySelectorAll('.success-message');
    
    errorMessages.forEach(msg => {
        msg.style.display = 'none';
        msg.textContent = '';
    });
    
    successMessages.forEach(msg => {
        msg.style.display = 'none';
        msg.textContent = '';
    });
}

// Show error message
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// Show success message
function showSuccess(elementId, message) {
    const successElement = document.getElementById(elementId);
    if (successElement) {
        successElement.textContent = message;
        successElement.style.display = 'block';
    }
}

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('remember').checked;
    
    // Clear previous messages
    clearMessages();
    
    // Basic validation
    if (!email) {
        showError('emailError', 'Email is required');
        return;
    }
    
    if (!password) {
        showError('passwordError', 'Password is required');
        return;
    }
    
    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline-flex';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Simulate successful login
        showSuccess('loginSuccess', 'Login successful! Redirecting to dashboard...');
        
        // Store user data (in a real app, this would come from the server)
        const userData = {
            name: 'John Doe',
            email: email,
            role: 'student'
        };
        
        localStorage.setItem('eduverse_user', JSON.stringify(userData));
        localStorage.setItem('eduverse_token', 'dummy_token_' + Date.now());
        
        // Redirect to dashboard after 2 seconds
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 2000);
        
        // Reset form
        event.target.reset();
        
        // Reset button state
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        submitBtn.disabled = false;
    }, 1500);
}

// Handle registration form submission
async function handleRegister(e) {
    e.preventDefault();
    clearMessages();
    
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const role = document.getElementById('role').value;
    const terms = document.getElementById('terms').checked;
    
    // Validation
    if (!fullName) {
        showError('fullNameError', 'Full name is required');
        return;
    }
    
    if (!email) {
        showError('emailError', 'Email is required');
        return;
    }
    
    if (!password) {
        showError('passwordError', 'Password is required');
        return;
    }
    
    if (password.length < 6) {
        showError('passwordError', 'Password must be at least 6 characters');
        return;
    }
    
    if (password !== confirmPassword) {
        showError('confirmPasswordError', 'Passwords do not match');
        return;
    }
    
    if (!role) {
        showError('roleError', 'Please select your role');
        return;
    }
    
    if (!terms) {
        showError('roleError', 'You must agree to the Terms of Service');
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline-block';
    submitBtn.disabled = true;
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        showSuccess('registerSuccess', 'Account created successfully! Redirecting to login...');
        
        // Clear form
        e.target.reset();
        
        // Redirect to login after 3 seconds
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 3000);
        
    } catch (error) {
        showError('emailError', 'Registration failed. Please try again.');
    } finally {
        // Reset button state
        btnText.style.display = 'inline-block';
        btnLoading.style.display = 'none';
        submitBtn.disabled = false;
    }
}

// Social login handlers
function setupSocialLogin() {
    const socialButtons = document.querySelectorAll('.social-btn');
    
    socialButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.classList.contains('google') ? 'Google' : 'Facebook';
            alert(`${platform} login would be implemented here in a real application.`);
        });
    });
}

// Newsletter subscription
function setupNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            if (email) {
                alert('Thank you for subscribing to our newsletter!');
                this.reset();
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
}

// Animate elements on scroll
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-card, .course-card, .testimonial-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize all functionality
document.addEventListener('DOMContentLoaded', function() {
    setupFormHandling();
    setupSocialLogin();
    setupNewsletter();
    setupScrollAnimations();
    
    // Check if user is already logged in
    const userData = localStorage.getItem('eduverse_user') || sessionStorage.getItem('eduverse_user');
    if (userData && window.location.pathname.includes('login.html')) {
        // Redirect to dashboard if already logged in
        window.location.href = 'dashboard.html';
    }
});

// Dashboard functionality
function setupDashboard() {
    // Sidebar navigation
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            sidebarLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Update section title
            const sectionTitle = this.querySelector('span').textContent;
            updateDashboardSection(sectionTitle);
        });
    });
    
    // User menu dropdown
    const userMenu = document.querySelector('.user-menu');
    if (userMenu) {
        userMenu.addEventListener('click', function(e) {
            e.stopPropagation();
            const dropdown = this.querySelector('.dropdown-menu');
            dropdown.style.opacity = dropdown.style.opacity === '1' ? '0' : '1';
            dropdown.style.visibility = dropdown.style.visibility === 'visible' ? 'hidden' : 'visible';
        });
    }
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function() {
        const dropdown = document.querySelector('.dropdown-menu');
        if (dropdown) {
            dropdown.style.opacity = '0';
            dropdown.style.visibility = 'hidden';
        }
    });
    
    // Mobile sidebar toggle
    const hamburger = document.querySelector('.hamburger');
    const sidebar = document.querySelector('.dashboard-sidebar');
    
    if (hamburger && sidebar) {
        hamburger.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
    
    // Quick action buttons
    const actionCards = document.querySelectorAll('.action-card');
    actionCards.forEach(card => {
        card.addEventListener('click', function() {
            const action = this.querySelector('span').textContent;
            handleQuickAction(action);
        });
    });
    
    // Course continue buttons
    const continueButtons = document.querySelectorAll('.course-card .btn');
    continueButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const courseCard = this.closest('.course-card');
            const courseTitle = courseCard.querySelector('h3').textContent;
            continueCourse(courseTitle);
        });
    });
    
    // Load user data
    loadUserData();
}

// Update dashboard section
function updateDashboardSection(sectionTitle) {
    console.log(`Switching to: ${sectionTitle}`);
    // In a real app, this would load different content based on the section
}

// Handle quick actions
function handleQuickAction(action) {
    switch(action) {
        case 'Continue Learning':
            // Navigate to the most recent course
            console.log('Continuing with most recent course');
            break;
        case 'Find Courses':
            // Navigate to course catalog
            console.log('Opening course catalog');
            break;
        case 'Download Certificate':
            // Show certificate download options
            console.log('Opening certificate downloads');
            break;
        case 'Schedule Study':
            // Open calendar/scheduling
            console.log('Opening study scheduler');
            break;
    }
}

// Continue course functionality
function continueCourse(courseTitle) {
    console.log(`Continuing course: ${courseTitle}`);
    // In a real app, this would navigate to the course player
}

// Load user data from localStorage
function loadUserData() {
    const userData = localStorage.getItem('eduverse_user');
    if (userData) {
        const user = JSON.parse(userData);
        const userName = document.querySelector('.user-name');
        if (userName) {
            userName.textContent = user.name;
        }
        
        const welcomeTitle = document.querySelector('.welcome-content h1');
        if (welcomeTitle) {
            welcomeTitle.textContent = `Welcome back, ${user.name}!`;
        }
    }
}

// Initialize dashboard if on dashboard page
if (window.location.pathname.includes('dashboard.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        setupDashboard();
    });
}

// Profile page functionality
function setupProfile() {
    // Tab navigation
    const navTabs = document.querySelectorAll('.nav-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    navTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            navTabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
    
    // Form submissions
    setupProfileForms();
    
    // Avatar editing
    setupAvatarEditing();
    
    // Load user data
    loadProfileData();
    
    // Session management
    setupSessionManagement();
}

// Setup profile forms
function setupProfileForms() {
    // Personal information form
    const personalForm = document.getElementById('personalForm');
    if (personalForm) {
        personalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handlePersonalInfoUpdate(this);
        });
    }
    
    // Security form
    const securityForm = document.getElementById('securityForm');
    if (securityForm) {
        securityForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handlePasswordUpdate(this);
        });
    }
    
    // Preferences form
    const preferencesForm = document.getElementById('preferencesForm');
    if (preferencesForm) {
        preferencesForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handlePreferencesUpdate(this);
        });
    }
    
    // Notifications form
    const notificationsForm = document.getElementById('notificationsForm');
    if (notificationsForm) {
        notificationsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleNotificationsUpdate(this);
        });
    }
}

// Handle personal information update
function handlePersonalInfoUpdate(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Saving...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Update user data in localStorage
        const userData = JSON.parse(localStorage.getItem('eduverse_user') || '{}');
        const updatedUserData = { ...userData, ...data };
        localStorage.setItem('eduverse_user', JSON.stringify(updatedUserData));
        
        // Update profile display
        updateProfileDisplay(updatedUserData);
        
        // Show success message
        showProfileMessage('Personal information updated successfully!', 'success');
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// Handle password update
function handlePasswordUpdate(form) {
    const currentPassword = form.querySelector('#currentPassword').value;
    const newPassword = form.querySelector('#newPassword').value;
    const confirmPassword = form.querySelector('#confirmNewPassword').value;
    
    if (!currentPassword || !newPassword || !confirmPassword) {
        showProfileMessage('Please fill in all password fields.', 'error');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showProfileMessage('New passwords do not match.', 'error');
        return;
    }
    
    if (newPassword.length < 8) {
        showProfileMessage('Password must be at least 8 characters long.', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Updating...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        showProfileMessage('Password updated successfully!', 'success');
        form.reset();
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// Handle preferences update
function handlePreferencesUpdate(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Get checkbox values
    const checkboxes = form.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        data[checkbox.id] = checkbox.checked;
    });
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Saving...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Store preferences in localStorage
        localStorage.setItem('eduverse_preferences', JSON.stringify(data));
        
        showProfileMessage('Preferences updated successfully!', 'success');
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// Handle notifications update
function handleNotificationsUpdate(form) {
    const checkboxes = form.querySelectorAll('input[type="checkbox"]');
    const notifications = {};
    
    checkboxes.forEach(checkbox => {
        notifications[checkbox.id] = checkbox.checked;
    });
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Saving...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Store notification settings in localStorage
        localStorage.setItem('eduverse_notifications', JSON.stringify(notifications));
        
        showProfileMessage('Notification settings updated successfully!', 'success');
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// Setup avatar editing
function setupAvatarEditing() {
    const avatarEdit = document.querySelector('.avatar-edit');
    if (avatarEdit) {
        avatarEdit.addEventListener('click', function() {
            // Create file input
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.style.display = 'none';
            
            fileInput.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const avatarImg = document.querySelector('.avatar-img');
                        avatarImg.src = e.target.result;
                        
                        // Store avatar in localStorage
                        localStorage.setItem('eduverse_avatar', e.target.result);
                        
                        showProfileMessage('Avatar updated successfully!', 'success');
                    };
                    reader.readAsDataURL(file);
                }
            });
            
            document.body.appendChild(fileInput);
            fileInput.click();
            document.body.removeChild(fileInput);
        });
    }
}

// Load profile data
function loadProfileData() {
    const userData = JSON.parse(localStorage.getItem('eduverse_user') || '{}');
    const avatar = localStorage.getItem('eduverse_avatar');
    const preferences = JSON.parse(localStorage.getItem('eduverse_preferences') || '{}');
    const notifications = JSON.parse(localStorage.getItem('eduverse_notifications') || '{}');
    
    // Update avatar if available
    if (avatar) {
        const avatarImg = document.querySelector('.avatar-img');
        if (avatarImg) {
            avatarImg.src = avatar;
        }
    }
    
    // Update form fields with user data
    if (userData.firstName) {
        const firstNameField = document.getElementById('firstName');
        if (firstNameField) firstNameField.value = userData.firstName;
    }
    
    if (userData.lastName) {
        const lastNameField = document.getElementById('lastName');
        if (lastNameField) lastNameField.value = userData.lastName;
    }
    
    if (userData.email) {
        const emailField = document.getElementById('email');
        if (emailField) emailField.value = userData.email;
    }
    
    // Update preferences
    Object.keys(preferences).forEach(key => {
        const field = document.getElementById(key);
        if (field) {
            if (field.type === 'checkbox') {
                field.checked = preferences[key];
            } else {
                field.value = preferences[key];
            }
        }
    });
    
    // Update notifications
    Object.keys(notifications).forEach(key => {
        const field = document.getElementById(key);
        if (field && field.type === 'checkbox') {
            field.checked = notifications[key];
        }
    });
}

// Update profile display
function updateProfileDisplay(userData) {
    const profileName = document.querySelector('.profile-info h1');
    const profileEmail = document.querySelector('.profile-email');
    
    if (profileName && userData.firstName && userData.lastName) {
        profileName.textContent = `${userData.firstName} ${userData.lastName}`;
    }
    
    if (profileEmail && userData.email) {
        profileEmail.textContent = userData.email;
    }
}

// Setup session management
function setupSessionManagement() {
    const endSessionButtons = document.querySelectorAll('.session-item .btn-danger');
    endSessionButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const sessionItem = this.closest('.session-item');
            sessionItem.style.opacity = '0.5';
            sessionItem.style.pointerEvents = 'none';
            
            setTimeout(() => {
                sessionItem.remove();
                showProfileMessage('Session ended successfully.', 'success');
            }, 500);
        });
    });
}

// Show profile message
function showProfileMessage(message, type) {
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `profile-message ${type}`;
    messageEl.textContent = message;
    messageEl.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        background: ${type === 'success' ? 'var(--success-color)' : 'var(--error-color)'};
    `;
    
    document.body.appendChild(messageEl);
    
    // Show message
    setTimeout(() => {
        messageEl.style.transform = 'translateX(0)';
    }, 100);
    
    // Hide message after 3 seconds
    setTimeout(() => {
        messageEl.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(messageEl);
        }, 300);
    }, 3000);
}

// Edit avatar function (global for onclick)
function editAvatar() {
    const avatarEdit = document.querySelector('.avatar-edit');
    if (avatarEdit) {
        avatarEdit.click();
    }
}

// Initialize profile if on profile page
if (window.location.pathname.includes('profile.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        setupProfile();
    });
}

// Utility functions
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add some interactive features
window.addEventListener('load', function() {
    // Animate hero stats
    const stats = document.querySelectorAll('.stat-number');
    if (stats.length > 0) {
        stats.forEach(stat => {
            const target = parseInt(stat.textContent.replace(/[^\d]/g, ''));
            const suffix = stat.textContent.replace(/\d/g, '');
            let current = 0;
            const increment = target / 50;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = formatNumber(Math.floor(current)) + suffix;
            }, 30);
        });
    }
    
    // Add hover effects to course cards
    const courseCards = document.querySelectorAll('.course-card');
    courseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}); 