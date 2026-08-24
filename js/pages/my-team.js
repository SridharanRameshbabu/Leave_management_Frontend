// My Team Page Logic

// Check auth and initialize
if (!initializePage()) {
    // Redirect handled by auth.js
} else if (!requireRole(['team_leader'])) {
    // Extra guard: only TLs should be here
    window.location.href = 'dashboard.html';
}

// Ensure the page loads data when ready
document.addEventListener('DOMContentLoaded', () => {
    loadTeam();
});

let teamMembers = [];

/**
 * Fetch and display the team members
 */
async function loadTeam() {
    try {
        showLoading();
        teamMembers = await UserAPI.getMyTeam();
        displayTeam();
    } catch (error) {
        showAlert('error', 'Failed to load team data');
        document.getElementById('teamTable').innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-danger">Failed to load data</td>
            </tr>
        `;
    } finally {
        hideLoading();
    }
}

/**
 * Display the team members in the table
 */
function displayTeam() {
    const tbody = document.getElementById('teamTable');
    tbody.innerHTML = '';

    if (!teamMembers || teamMembers.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted py-4">
                    <i class="bi bi-inbox fs-4 d-block mb-2"></i>
                    No employees are currently assigned to your team.
                </td>
            </tr>
        `;
        return;
    }

    teamMembers.forEach(user => {
        const row = document.createElement('tr');

        // Status Badge Logic
        const statusClass = user.currentStatus === 'Working' ? 'bg-success' : 'bg-warning text-dark';
        const displayStatus = user.currentStatus || 'Working';

        // Avatar logic
        const avatarUrl = user.profileImage
            ? `${API_BASE_URL.replace('/api', '')}/uploads/${user.profileImage}`
            : 'assets/images/default-avatar.png';

        row.innerHTML = `
            <td><span class="badge bg-secondary">${user.empId || 'N/A'}</span></td>
            <td>
                <div class="d-flex align-items-center">
                    <img src="${avatarUrl}" alt="avatar" class="rounded-circle me-3" style="width: 40px; height: 40px; object-fit: cover;" onerror="this.src='assets/images/default-avatar.png'">
                    <div>
                        <strong>${user.name}</strong>
                    </div>
                </div>
            </td>
            <td>${user.email}</td>
            <td>${user.designation || '-'}</td>
            <td><span class="badge ${statusClass}">${displayStatus}</span></td>
            <td>${formatDate(user.joiningDate, 'short') || '-'}</td>
        `;

        tbody.appendChild(row);
    });
}
