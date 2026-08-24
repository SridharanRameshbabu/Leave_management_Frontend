// Dashboard Page Script

// Initialize page
if (!initializePage()) {
    // Redirected by initializePage
}

// Get user info
const userInfo = getUserInfo();
const role = getUserRole();

// Display user name and empId
document.getElementById('userName').textContent = `${userInfo.name || 'User'} (${userInfo.empId || 'N/A'})`;

// Show/Hide action cards based on role
if (role === 'super_admin') {
    // Hide employee features
    document.getElementById('applyLeaveCard').style.display = 'none';
    document.getElementById('myRequestsCard').style.display = 'none';

    // Show admin features
    document.getElementById('approvalsCard').style.display = 'block';
    document.getElementById('usersCard').style.display = 'block';
    document.getElementById('policiesCard').style.display = 'block';
    document.getElementById('settingsCard').style.display = 'block';

    // Update table title
    const tableHeader = document.querySelector('#recentRequestsTable').closest('table').querySelector('thead tr');
    if (tableHeader) {
        tableHeader.innerHTML = '<th>Employee</th><th>Start</th><th>End</th><th>Days</th><th>Status</th><th>Docs</th>';
    }
    document.getElementById('recentRequestsTitle').innerHTML = '<i class="bi bi-clock-history me-2"></i>Pending HR Leave Requests';
} else if (role === 'team_leader' || role === 'hr') {
    document.getElementById('approvalsCard').style.display = 'block';

    if (role === 'team_leader') {
        document.getElementById('myTeamCard').style.display = 'block';
    }
}

// Super Admin gets a different dashboard - management focused
if (role === 'super_admin') {
    showSuperAdminDashboard();
} else {
    // Regular employee/TL/HR dashboard
    showEmployeeDashboard();
}

// Load common elements like Status Board
loadStatusBoard();

// Super Admin Dashboard - Management focused
function showSuperAdminDashboard() {
    // Hide leave balance section - Super Admin doesn't need it
    document.getElementById('leaveBalanceSection').innerHTML = `
        <div class="col-12">
            <div class="alert alert-info">
                <i class="bi bi-info-circle me-2"></i>
                <strong>Welcome, Super Admin!</strong> You have full system access to manage users, policies, and settings.
            </div>
        </div>
    `;

    // Load HR pending approvals (requests from HR that need Super Admin approval)
    loadHRPendingRequests();
}

// Regular Employee Dashboard
function showEmployeeDashboard() {
    loadLeaveBalance();
    loadRecentRequests();
    loadPendingCount();
}

// Load leave balance (for employees/TL/HR only)
async function loadLeaveBalance() {
    try {
        const balances = await BalanceAPI.getMy();

        const balanceSection = document.getElementById('leaveBalanceSection');
        balanceSection.innerHTML = '';

        if (!balances || balances.message || !balances.leaveTypes || Object.keys(balances.leaveTypes).length === 0) {
            balanceSection.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-info">
                        <i class="bi bi-info-circle me-2"></i>
                        No leave balance allocated yet. Please contact HR.
                    </div>
                </div>
            `;
            return;
        }

        Object.entries(balances.leaveTypes).forEach(([leaveType, balance]) => {
            const card = document.createElement('div');
            card.className = 'stat-card';

            const typeConfig = {
                'casual': { icon: 'bi-calendar', color: 'primary' },
                'sick': { icon: 'bi-heart-pulse', color: 'danger' },
                'earned': { icon: 'bi-award', color: 'success' }
            };

            const config = typeConfig[leaveType.toLowerCase()] || { icon: 'bi-calendar-check', color: 'primary' };

            // Capitalize first letter for display
            const displayType = leaveType.charAt(0).toUpperCase() + leaveType.slice(1);

            // Calculate usage percentage for progress bar
            const totalAllocated = balance.allocated || 1; // avoid division by zero
            const usedAmount = balance.used || 0;
            const percentage = Math.min(100, Math.round((usedAmount / totalAllocated) * 100));

            card.innerHTML = `
                <div class="d-flex justify-content-between align-items-start mb-3">
                    <div>
                        <div class="stat-label text-uppercase small fw-bold text-muted mb-1">${displayType} Leave</div>
                        <div class="stat-value lh-1" style="font-size: 2.75rem; color: var(--gray-800);">${balance.remaining || 0}</div>
                    </div>
                    <div class="stat-icon ${config.color} m-0 shadow-sm rounded-circle d-flex align-items-center justify-content-center" style="width: 54px; height: 54px; font-size: 1.5rem;">
                        <i class="bi ${config.icon}"></i>
                    </div>
                </div>
                
                <div class="progress mt-4 mb-2" style="height: 6px; border-radius: 3px; background-color: var(--gray-200); overflow: visible;">
                    <div class="progress-bar bg-${config.color} rounded" role="progressbar" style="width: ${percentage}%; position: relative;">
                        <span style="position: absolute; right: 0; top: -20px; font-size: 0.65rem; color: var(--gray-600); font-weight: bold;">${percentage}%</span>
                    </div>
                </div>
                
                <div class="d-flex justify-content-between small text-muted mt-2 fw-medium" style="font-size: 0.8rem;">
                    <span><i class="bi bi-arrow-down-right me-1 text-danger"></i>${usedAmount} Used</span>
                    <span><i class="bi bi-layers me-1 text-primary"></i>${totalAllocated} Allocated</span>
                </div>
            `;

            balanceSection.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading balance:', error);
        document.getElementById('leaveBalanceSection').innerHTML = `
            <div class="col-12">
                <div class="alert alert-warning">
                    <i class="bi bi-exclamation-triangle me-2"></i>
                    Unable to load leave balance. Please try again later.
                </div>
            </div>
        `;
    }
}

// Load recent requests (for employees/TL/HR only)
async function loadRecentRequests() {
    try {
        const requests = await LeaveAPI.getMyRequests();

        const tbody = document.getElementById('recentRequestsTable');
        tbody.innerHTML = '';

        if (!requests || requests.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center text-muted">No leave requests found</td>
                </tr>
            `;
            return;
        }

        // Show only last 5 requests
        const recentRequests = requests.slice(0, 5);

        recentRequests.forEach(request => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div class="d-flex align-items-center">
                        <div class="me-3">
                            ${getLeaveTypeBadge(request.leaveType)}
                            ${request.isMedicalDocument ? '<span class="badge bg-danger ms-1" style="font-size: 0.65rem;">Medical</span>' : ''}
                        </div>
                    </div>
                </td>
                <td class="text-muted fw-medium">${formatDate(request.startDate, 'short')}</td>
                <td class="text-muted fw-medium">${formatDate(request.endDate, 'short')}</td>
                <td><span class="badge bg-light text-dark border px-2 py-1">${request.duration} ${request.duration > 1 ? 'days' : 'day'}</span></td>
                <td>${getStatusBadge(request.status)}</td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading requests:', error);
        document.getElementById('recentRequestsTable').innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-danger">
                    <i class="bi bi-exclamation-circle me-2"></i>
                    Error loading requests
                </td>
            </tr>
        `;
    }
}

// Load HR pending requests (for Super Admin only)
async function loadHRPendingRequests() {
    try {
        const pending = await LeaveAPI.getPending();

        const tbody = document.getElementById('recentRequestsTable');
        tbody.innerHTML = '';

        if (!pending || pending.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center text-muted">No pending HR leave requests</td>
                </tr>
            `;
            return;
        }

        // Show only requests relevant to super admin (pending_hr or pending_md)
        const relevantPending = pending.filter(r => r.status === 'pending_hr' || r.status === 'pending_md').slice(0, 5);

        if (relevantPending.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center text-muted">No pending HR leave requests</td>
                </tr>
            `;
            return;
        }

        relevantPending.forEach(request => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <strong>${request.employee ? request.employee.name : 'Unknown User'}</strong> - 
                    ${getLeaveTypeBadge(request.leaveType)}
                    ${request.isMedicalDocument ? '<span class="badge bg-danger ms-1" style="font-size: 0.65rem;">Medical</span>' : ''}
                </td>
                <td>${formatDate(request.startDate, 'short')}</td>
                <td>${formatDate(request.endDate, 'short')}</td>
                <td>${request.duration} ${request.duration > 1 ? 'days' : 'day'}</td>
                <td>${getStatusBadge(request.status)}</td>
                <td>
                    <div class="d-flex gap-1 text-center">
                        ${request.approvalDocument ? `
                            <a href="${API_BASE_URL.replace('/api', '')}/${request.approvalDocument}" target="_blank" class="text-primary" title="Medical Certificate">
                                <i class="bi bi-file-earmark-medical"></i>
                            </a>
                        ` : ''}
                        ${request.dischargeDocument ? `
                            <a href="${API_BASE_URL.replace('/api', '')}/${request.dischargeDocument}" target="_blank" class="text-info" title="Discharge Certificate">
                                <i class="bi bi-file-earmark-text"></i>
                            </a>
                        ` : ''}
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading HR requests:', error);
        document.getElementById('recentRequestsTable').innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-danger">
                    <i class="bi bi-exclamation-circle me-2"></i>
                    Error loading requests
                </td>
            </tr>
        `;
    }
}

// Load pending approvals count
async function loadPendingCount() {
    if (role === 'team_leader' || role === 'hr' || role === 'super_admin') {
        try {
            const pending = await LeaveAPI.getPending();
            const count = pending ? pending.length : 0;
            document.getElementById('pendingCount').textContent = `${count} pending`;
        } catch (error) {
            console.error('Error loading pending count:', error);
        }
    }
}

// Load Today's Status Board
async function loadStatusBoard() {
    try {
        const users = await UserAPI.getStatusBoard();
        const boardList = document.getElementById('statusBoardList');
        boardList.innerHTML = '';

        if (!users || users.length === 0) {
            boardList.innerHTML = '<div class="text-center text-muted py-3">No employees found.</div>';
            return;
        }

        users.forEach(user => {
            const isWorking = user.currentStatus !== 'On Leave';
            const iconColor = isWorking ? 'text-success' : 'text-warning';

            // Just a default fallback avatar logic
            const avatarUrl = user.profileImage
                ? `${API_BASE_URL.replace('/api', '')}/uploads/${user.profileImage}`
                : 'https://via.placeholder.com/40';

            const item = document.createElement('div');
            item.className = 'd-flex align-items-center mb-3 pb-2 border-bottom';
            item.innerHTML = `
                <div class="position-relative">
                    <img src="${avatarUrl}" alt="${user.name}" class="rounded-circle me-3 border border-2 ${isWorking ? 'border-success' : 'border-warning'}" style="width: 48px; height: 48px; object-fit: cover;">
                    <span class="position-absolute bottom-0 start-50 translate-middle-x bg-${isWorking ? 'success' : 'warning'} border border-white rounded-circle" style="width: 12px; height: 12px; margin-left: -8px;"></span>
                </div>
                <div class="flex-grow-1">
                    <h6 class="mb-0 fw-bold text-dark">${user.name}</h6>
                    <small class="text-muted" style="font-size: 0.8rem;">${user.designation || 'Employee'}</small>
                </div>
                <span class="badge ${isWorking ? 'bg-success bg-opacity-10 text-success' : 'bg-warning bg-opacity-10 text-warning-dark'} border-0 px-3 py-2 rounded-pill fw-semibold shadow-sm">
                    ${isWorking ? 'Working' : 'On Leave'}
                </span>
            `;
            boardList.appendChild(item);
        });

        // Remove the last border-bottom for cleaner UI
        if (boardList.lastElementChild) {
            boardList.lastElementChild.classList.remove('border-bottom');
        }

    } catch (error) {
        console.error('Error loading status board:', error);
        document.getElementById('statusBoardList').innerHTML = `
            <div class="text-center text-danger py-3">
                <i class="bi bi-exclamation-circle me-2"></i>Failed to load status.
            </div>
        `;
    }
}
