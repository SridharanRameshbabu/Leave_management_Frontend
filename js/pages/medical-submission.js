// Medical Submission Page Script

// Initialize page ensure logged in
if (!initializePage()) {
    // Redirected
}

// Set min date to today for inputs (though for medical they might submit past dates)
// We will let the backend handle date validations if any, or just ensure end >= start.
const todayDate = new Date().toISOString().split('T')[0];

function updateDuration() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;

    if (!startDate || !endDate) {
        document.getElementById('duration').value = '0 days';
        return;
    }

    const days = calculateDuration(startDate, endDate);
    if (days < 0) {
        document.getElementById('duration').value = 'Invalid Date Range';
        document.getElementById('duration').classList.add('text-danger');
    } else {
        document.getElementById('duration').value = `${days} ${days > 1 ? 'days' : 'day'}`;
        document.getElementById('duration').classList.remove('text-danger');
    }
}

document.getElementById('startDate').addEventListener('change', updateDuration);
document.getElementById('endDate').addEventListener('change', updateDuration);


// Handle Form Submission
document.getElementById('medicalSubmissionForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    const reason = document.getElementById('reason').value.trim();
    const medicalFile = document.getElementById('medicalCertificate').files[0];
    const dischargeFile = document.getElementById('dischargeCertificate').files[0];

    // Basic Date Logic
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (end < start) {
        showAlert('error', 'End date cannot be before start date.');
        return;
    }

    // Since we expect files, we use FormData
    const formData = new FormData();
    formData.append('startDate', startDate);
    formData.append('endDate', endDate);
    formData.append('reason', reason);

    if (medicalFile) {
        formData.append('medicalCertificate', medicalFile);
    } else {
        showAlert('error', 'Medical Certificate is strictly required.');
        return;
    }

    if (dischargeFile) {
        formData.append('dischargeCertificate', dischargeFile);
    }

    try {
        showLoading();

        // 1. Send the multipart form data request to backend
        const response = await LeaveAPI.submitMedical(formData);

        hideLoading();
        showAlert('success', 'Medical documents submitted to HR successfully!');

        // 2. Clear Form
        document.getElementById('medicalSubmissionForm').reset();
        document.getElementById('duration').value = '0 days';

        // 3. Redirect back to dash
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 2000);

    } catch (error) {
        hideLoading();
        showAlert('error', error.message || 'Failed to submit medical documents.');
    }
});
