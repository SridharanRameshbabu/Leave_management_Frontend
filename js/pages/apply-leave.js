// Apply Leave Page Script

// Initialize page
if (!initializePage()) {
    // Redirected
}

let balances = [];

// Load leave balance
async function loadBalance() {
    try {
        balances = await BalanceAPI.getMy();

        const balanceDisplay = document.getElementById('balanceDisplay');

        if (!balances || balances.message || !balances.leaveTypes || Object.keys(balances.leaveTypes).length === 0) {
            balanceDisplay.innerHTML = `
                <div class="alert alert-info mb-0">
                    <small>No leave balance allocated yet.</small>
                </div>
            `;
            return;
        }

        let html = '<div class="list-group list-group-flush">';
        Object.entries(balances.leaveTypes).forEach(([leaveType, balance]) => {
            // Capitalize first letter
            const displayType = leaveType.charAt(0).toUpperCase() + leaveType.slice(1);
            html += `
                <div class="list-group-item px-0">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <strong>${displayType}</strong>
                            <small class="d-block text-muted">
                                Allocated: ${balance.allocated} | Used: ${balance.used}
                            </small>
                        </div>
                        <div class="text-end">
                            <h4 class="mb-0 text-primary">${balance.remaining}</h4>
                            <small class="text-muted">remaining</small>
                        </div>
                    </div>
                </div>
            `;
        });
        html += '</div>';
        balanceDisplay.innerHTML = html;
    } catch (error) {
        console.error('Error loading balance:', error);
        document.getElementById('balanceDisplay').innerHTML = `
            <div class="alert alert-danger mb-0">
                <small>Error loading balance</small>
            </div>
        `;
    }
}

// Calculate duration when dates or session change
function updateDuration() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    const session = document.getElementById('session').value;

    if (!startDate || !endDate) {
        document.getElementById('duration').value = '0 days';
        return;
    }

    if (session !== 'full_day') {
        // Half day
        if (startDate !== endDate) {
            showAlert('warning', 'Half-day leave must be for a single date');
            document.getElementById('endDate').value = startDate;
        }
        document.getElementById('duration').value = '0.5 days (Half Day)';
    } else {
        // Full day
        const days = calculateDuration(startDate, endDate);
        document.getElementById('duration').value = `${days} ${days > 1 ? 'days' : 'day'}`;
    }
}

// Event listeners for date and session changes
document.getElementById('startDate').addEventListener('change', updateDuration);
document.getElementById('endDate').addEventListener('change', updateDuration);
document.getElementById('session').addEventListener('change', updateDuration);

// Handle form submission
document.getElementById('applyLeaveForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const leaveType = document.getElementById('leaveType').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    const session = document.getElementById('session').value;
    const reason = document.getElementById('reason').value.trim();

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (start < today) {
        showAlert('error', 'Start date cannot be in the past');
        return;
    }

    if (end < start) {
        showAlert('error', 'End date cannot be before start date');
        return;
    }

    // Half-day validation
    if (session !== 'full_day' && startDate !== endDate) {
        showAlert('error', 'Half-day leave must be for a single date');
        return;
    }

    // Check balance
    const balance = balances?.leaveTypes ? balances.leaveTypes[leaveType.toLowerCase()] : null;
    let duration = session === 'full_day' ? calculateDuration(startDate, endDate) : 0.5;

    if (!balance || balance.remaining < duration) {
        showAlert('error', `Insufficient ${leaveType} leave balance. You only have ${balance ? balance.remaining : 0} days remaining.`);
        return;
    }

    const leaveData = {
        leaveType,
        startDate,
        endDate,
        session,
        reason
    };

    try {
        showLoading();

        const response = await LeaveAPI.apply(leaveData);

        hideLoading();
        showAlert('success', 'Leave request submitted successfully!');

        // Reset form
        document.getElementById('applyLeaveForm').reset();
        document.getElementById('duration').value = '0 days';

        // Refresh balance
        loadBalance();

        // Redirect after delay
        setTimeout(() => {
            window.location.href = 'my-requests.html';
        }, 2000);
    } catch (error) {
        hideLoading();
        showAlert('error', error.message || 'Failed to submit leave request');
    }
});

// Load balance on page load
loadBalance();

// Set min date to today
const today = new Date().toISOString().split('T')[0];
document.getElementById('startDate').setAttribute('min', today);
document.getElementById('endDate').setAttribute('min', today);
