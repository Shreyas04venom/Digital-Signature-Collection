let submissions = [];

const fullNameInput = document.getElementById('fullName');
const departmentInput = document.getElementById('department');
const positionInput = document.getElementById('position');
const submitBtn = document.getElementById('submitBtn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const submissionsSection = document.getElementById('submissionsSection');
const submissionsList = document.getElementById('submissionsList');

document.addEventListener('DOMContentLoaded', () => {
    loadSubmissions();
    setupEventListeners();
});

function setupEventListeners() {
    submitBtn.addEventListener('click', handleSubmit);

    const inputs = [fullNameInput, departmentInput, positionInput];
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.transform = 'translateY(-2px)';
        });

        input.addEventListener('blur', () => {
            input.parentElement.style.transform = 'translateY(0)';
        });
    });
}

function validateForm() {
    const fullName = fullNameInput.value.trim();
    const department = departmentInput.value.trim();
    const position = positionInput.value.trim();

    if (!fullName) {
        showToast('Please enter your full name');
        fullNameInput.focus();
        return false;
    }

    if (!department) {
        showToast('Please enter your department');
        departmentInput.focus();
        return false;
    }

    if (!position) {
        showToast('Please enter your position');
        positionInput.focus();
        return false;
    }

    return true;
}

function handleSubmit() {
    if (!validateForm()) {
        return;
    }

    const submission = {
        id: Date.now().toString(),
        fullName: fullNameInput.value.trim(),
        department: departmentInput.value.trim(),
        position: positionInput.value.trim(),
        timestamp: new Date().toISOString()
    };

    submissions.push(submission);
    saveToLocalStorage();
    displaySubmissions();
    clearForm();
    showToast('Your signature has been recorded!');
}

function clearForm() {
    fullNameInput.value = '';
    departmentInput.value = '';
    positionInput.value = '';
    fullNameInput.focus();
}

function saveToLocalStorage() {
    localStorage.setItem('openLetterSubmissions', JSON.stringify(submissions));
}

function loadSubmissions() {
    const stored = localStorage.getItem('openLetterSubmissions');
    if (stored) {
        submissions = JSON.parse(stored);
        displaySubmissions();
    }
}

function displaySubmissions() {
    if (submissions.length === 0) {
        submissionsSection.style.display = 'none';
        return;
    }

    submissionsSection.style.display = 'block';
    submissionsList.innerHTML = '';

    [...submissions].reverse().forEach((submission, index) => {
        const item = createSubmissionItem(submission, submissions.length - index);
        submissionsList.appendChild(item);
    });
}

function createSubmissionItem(submission, number) {
    const div = document.createElement('div');
    div.className = 'submission-item';
    div.innerHTML = `
        <div class="submission-header">
            <div class="submission-field">
                <span class="submission-label">#${number}</span>
            </div>
            <button class="delete-submission-btn" onclick="deleteSubmission('${submission.id}')">
                <span class="delete-icon">🗑️</span> Delete
            </button>
        </div>
        <div class="submission-field">
            <span class="submission-label">Full Name:</span>
            <span class="submission-value">${escapeHtml(submission.fullName)}</span>
        </div>
        <div class="submission-field">
            <span class="submission-label">Department:</span>
            <span class="submission-value">${escapeHtml(submission.department)}</span>
        </div>
        <div class="submission-field">
            <span class="submission-label">Position:</span>
            <span class="submission-value">${escapeHtml(submission.position)}</span>
        </div>
        <div class="submission-field">
            <span class="submission-label">Submitted:</span>
            <span class="submission-value">${formatDate(submission.timestamp)}</span>
        </div>
    `;
    return div;
}

function deleteSubmission(id) {
    if (!confirm('Are you sure you want to delete this signature?')) {
        return;
    }

    submissions = submissions.filter(s => s.id !== id);
    saveToLocalStorage();
    displaySubmissions();
    showToast('Signature deleted successfully');
}

window.deleteSubmission = deleteSubmission;

function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function formatDate(isoString) {
    const date = new Date(isoString);
    return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
}
