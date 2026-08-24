// Common Utility Functions and Components

/**
 * Show alert notification
 */
function showAlert(type, message, duration = 4000) {
    // Remove existing alerts
    const existingAlert = document.querySelector('.alert-notification');
    if (existingAlert) {
        existingAlert.remove();
    }

    const alertTypes = {
        success: { class: 'alert-success', icon: '✓' },
        error: { class: 'alert-danger', icon: '✕' },
        warning: { class: 'alert-warning', icon: '⚠' },
        info: { class: 'alert-info', icon: 'ℹ' }
    };

    const config = alertTypes[type] || alertTypes.info;

    const alertDiv = document.createElement('div');
    alertDiv.className = `alert ${config.class} alert-dismissible fade show alert-notification`;
    alertDiv.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 9999; min-width: 300px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);';
    alertDiv.innerHTML = `
        <strong>${config.icon}</strong> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(alertDiv);

    // Auto dismiss
    if (duration > 0) {
        setTimeout(() => {
            alertDiv.classList.remove('show');
            setTimeout(() => alertDiv.remove(), 150);
        }, duration);
    }
}

/**
 * Show loading spinner
 */
function showLoading() {
    const spinner = document.createElement('div');
    spinner.id = 'loading-spinner';
    spinner.className = 'loading-overlay';
    spinner.innerHTML = `
        <div class="spinner-border text-primary" role="status" style="width: 3rem; height: 3rem;">
            <span class="visually-hidden">Loading...</span>
        </div>
    `;
    document.body.appendChild(spinner);
}

/**
 * Hide loading spinner
 */
function hideLoading() {
    const spinner = document.getElementById('loading-spinner');
    if (spinner) {
        spinner.remove();
    }
}

/**
 * Format date to readable string
 */
function formatDate(dateString, format = 'default') {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);

    if (format === 'short') {
        return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    } else if (format === 'long') {
        return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    } else {
        return date.toLocaleDateString('en-IN');
    }
}

/**
 * Get proper profile image URL
 */
function getProfileImageUrl(profileImage) {
    if (!profileImage) {
        return 'assets/images/default-avatar.png';
    }

    let imagePath = profileImage;

    // If the path doesn't include /uploads/, add it
    if (!imagePath.startsWith('/uploads/')) {
        // Remove leading slash if present
        imagePath = imagePath.startsWith('/') ? imagePath.substring(1) : imagePath;
        imagePath = `/uploads/${imagePath}`;
    }

    // Construct full URL
    return `${API_BASE_URL.replace('/api', '')}${imagePath}`;
}

/**
 * Calculate duration between two dates
 */
function calculateDuration(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
}

/**
 * Get status badge HTML
 */
function getStatusBadge(status) {
    const statusConfig = {
        'pending_tl': { class: 'bg-warning text-dark', text: 'Pending TL' },
        'pending_hr': { class: 'bg-info text-white', text: 'Pending HR' },
        'pending_md': { class: 'bg-primary text-white', text: 'Pending MD' },
        'approved': { class: 'bg-success text-white', text: 'Approved' },
        'rejected': { class: 'bg-danger text-white', text: 'Rejected' },
        'active': { class: 'bg-success text-white', text: 'Active' },
        'inactive': { class: 'bg-secondary text-white', text: 'Inactive' }
    };

    const config = statusConfig[status] || { class: 'bg-secondary text-white', text: status };
    return `<span class="badge ${config.class}">${config.text}</span>`;
}

/**
 * Get leave type badge
 */
function getLeaveTypeBadge(leaveType) {
    const typeConfig = {
        'casual': { class: 'bg-primary', text: 'Casual' },
        'sick': { class: 'bg-danger', text: 'Sick' },
        'earned': { class: 'bg-success', text: 'Earned' }
    };

    const config = typeConfig[leaveType] || { class: 'bg-secondary', text: leaveType };
    return `<span class="badge ${config.class}">${config.text}</span>`;
}

/**
 * Render Sidebar and Topbar
 */
function renderNavbar() {
    const role = getUserRole();
    const userInfo = getUserInfo();

    if (!role || !userInfo) return '';

    // Automatically add the sidebar class to the body
    document.body.classList.add('has-sidebar');

    // Role-specific navigation items
    let navItems = '';

    // Dashboard (everyone)
    navItems += `
        <li class="nav-item">
            <a class="nav-link ${window.location.pathname.includes('dashboard') ? 'active' : ''}" href="dashboard.html">
                <i class="bi bi-speedometer2"></i> <span>Dashboard</span>
            </a>
        </li>`;

    // Super Admin gets different nav
    if (role === 'super_admin') {
        navItems += `
            <div class="sidebar-title">Approvals</div>
            <li class="nav-item">
                <a class="nav-link ${window.location.pathname.includes('pending-approvals') ? 'active' : ''}" href="pending-approvals.html">
                    <i class="bi bi-check-circle"></i> <span>Approvals</span>
                </a>
            </li>
            
            <div class="sidebar-title">Administration</div>
            <li class="nav-item">
                <a class="nav-link ${window.location.pathname.includes('users') ? 'active' : ''}" href="users.html">
                    <i class="bi bi-people"></i> <span>Manage Users</span>
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link ${window.location.pathname.includes('leave-policies') ? 'active' : ''}" href="leave-policies.html">
                    <i class="bi bi-file-text"></i> <span>Leave Policies</span>
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link ${window.location.pathname.includes('leave-balance') ? 'active' : ''}" href="leave-balance.html">
                    <i class="bi bi-wallet2"></i> <span>Leave Balance</span>
                </a>
            </li>
            
            <div class="sidebar-title">Configuration</div>
            <li class="nav-item">
                <a class="nav-link ${window.location.pathname.includes('company-settings') ? 'active' : ''}" href="company-settings.html">
                    <i class="bi bi-sliders"></i> <span>Settings</span>
                </a>
            </li>
        `;
    } else {
        // Employee, TL, HR get standard nav
        navItems += `
            <div class="sidebar-title">Leave Management</div>
            <li class="nav-item">
                <a class="nav-link ${window.location.pathname.includes('apply-leave') ? 'active' : ''}" href="apply-leave.html">
                    <i class="bi bi-plus-circle"></i> <span>Apply Leave</span>
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link ${window.location.pathname.includes('my-requests') ? 'active' : ''}" href="my-requests.html">
                    <i class="bi bi-list-check"></i> <span>My Requests</span>
                </a>
            </li>
        `;

        // TL/HR get additional items
        if (role === 'team_leader' || role === 'hr') {
            navItems += `
                <div class="sidebar-title">Team Management</div>
                <li class="nav-item">
                    <a class="nav-link ${window.location.pathname.includes('pending-approvals') ? 'active' : ''}" href="pending-approvals.html">
                        <i class="bi bi-check-circle"></i> <span>Approvals</span>
                    </a>
                </li>
            `;
        }

        // HR gets management items
        if (role === 'hr') {
            navItems += `
                <div class="sidebar-title">Administration</div>
                <li class="nav-item">
                    <a class="nav-link ${window.location.pathname.includes('users') ? 'active' : ''}" href="users.html">
                        <i class="bi bi-people"></i> <span>Manage Users</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link ${window.location.pathname.includes('leave-policies') ? 'active' : ''}" href="leave-policies.html">
                        <i class="bi bi-file-text"></i> <span>Leave Policies</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link ${window.location.pathname.includes('leave-balance') ? 'active' : ''}" href="leave-balance.html">
                        <i class="bi bi-wallet2"></i> <span>Leave Balance</span>
                    </a>
                </li>
            `;
        }
    }

    const layoutHTML = `
        <!-- Sidebar -->
        <nav class="sidebar" id="sidebar">
            <a class="sidebar-brand" href="dashboard.html">
                <img src="assets/images/js.png" alt="JS Logo" style="height: 24px; object-fit: contain;" class="me-2"> 
                <span>JS Infotech</span>
            </a>
            <div class="overflow-auto py-2">
                <ul class="nav flex-column">
                    ${navItems}
                </ul>
            </div>
        </nav>

        <!-- Topbar -->
        <div class="topbar" id="topbar">
            <div class="d-flex align-items-center">
                <button class="toggle-btn" id="sidebarToggle">
                    <i class="bi bi-list"></i>
                </button>
            </div>
            
            <div class="dropdown">
                <a href="#" class="d-flex align-items-center justify-content-end text-decoration-none text-dark dropdown-toggle" id="userMenu" data-bs-toggle="dropdown" aria-expanded="false">
                    <div class="me-3 text-end d-none d-md-flex flex-column justify-content-center h-100">
                        <div class="fw-bold fs-6 lh-1 mb-1">${userInfo.name}</div>
                        <small class="text-muted" style="font-size: 0.70rem; letter-spacing: 0.5px;">${role.replace('_', ' ').toUpperCase()}</small>
                    </div>
                    <div class="d-flex align-items-center justify-content-center rounded-circle border border-2 border-white shadow-sm" style="width: 44px; height: 44px; overflow: hidden;">
                        <img src="${getProfileImageUrl(userInfo.profileImage)}" alt="Profile" style="width: 100%; height: 100%; object-fit: fill;">
                    </div>
                </a>
                <ul class="dropdown-menu dropdown-menu-end shadow-lg border-0 mt-2" aria-labelledby="userMenu">
                    <li><a class="dropdown-item" href="profile.html"><i class="bi bi-person me-2"></i> My Profile</a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a class="dropdown-item text-danger" href="#" onclick="logout(); return false;"><i class="bi bi-box-arrow-right me-2"></i> Log out</a></li>
                </ul>
            </div>
        </div>
    `;

    const navContainer = document.getElementById('navbar');
    // For wider compatibility during transition, we might still be injecting into #navbar
    // But conceptually we are rendering a full layout
    if (navContainer) {
        navContainer.outerHTML = layoutHTML;
    } else {
        // Fallback if no #navbar exists, prepend to body
        document.body.insertAdjacentHTML('afterbegin', layoutHTML);
    }

    // Add toggle event listener
    setTimeout(() => {
        const toggleBtn = document.getElementById('sidebarToggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                if (window.innerWidth <= 991) {
                    document.getElementById('sidebar').classList.toggle('expanded');
                } else {
                    document.body.classList.toggle('sidebar-collapsed');
                    document.getElementById('sidebar').classList.toggle('collapsed');
                }
            });
        }
    }, 100);

    return layoutHTML;
}

/**
 * Initialize page - check auth and render navbar
 */
function initializePage(requiredRoles = null) {
    if (requiredRoles) {
        if (!requireRole(requiredRoles)) {
            return false;
        }
    } else {
        if (!requireAuth()) {
            return false;
        }
    }

    renderNavbar();
    return true;
}

/**
 * Confirm action with modal
 */
function confirmAction(message, callback) {
    if (confirm(message)) {
        callback();
    }
}
