// Sample data storage (in production, this would be handled by PHP/MySQL)
let students = JSON.parse(localStorage.getItem('students') || '[]');
let currentDataType = '';
let filteredData = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    updateStats();

    document.querySelectorAll('#nuFields input[required], #foreignFields input[required]').forEach(input => {
        input.setAttribute('data-original-required', 'true');
    });

    document.getElementById('studentForm').addEventListener('submit', function (e) {
        e.preventDefault();
        saveStudent();
    });
});

function showTab(tab) {
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    document.getElementById(tab + '-tab').classList.add('active');

    // Show/hide sections
    document.getElementById('entry-section').style.display = tab === 'entry' ? 'block' : 'none';
    document.getElementById('view-section').style.display = tab === 'view' ? 'block' : 'none';

    if (tab === 'view') {
        resetDataView();
    }
}

function toggleFields() {
    const studentType = document.getElementById('studentType').value;
    const commonFields = document.getElementById('commonFields');
    const nuFields = document.getElementById('nuFields');
    const foreignFields = document.getElementById('foreignFields');

    // Remove required from potentially hidden fields
    document.querySelectorAll('#nuFields input, #foreignFields input').forEach(input => {
        input.removeAttribute('required');
    });

    if (studentType === 'out_bound') {
        commonFields.style.display = 'block';
        nuFields.style.display = 'block';
        foreignFields.style.display = 'none';

        nuFields.querySelectorAll('input').forEach(input => {
            if (input.hasAttribute('data-original-required')) {
                input.setAttribute('required', '');
            }
        });

    } else if (studentType === 'in_bound') {
        commonFields.style.display = 'block';
        nuFields.style.display = 'none';
        foreignFields.style.display = 'block';

        foreignFields.querySelectorAll('input').forEach(input => {
            if (input.hasAttribute('data-original-required')) {
                input.setAttribute('required', '');
            }
        });

    } else {
        commonFields.style.display = 'none';
        nuFields.style.display = 'none';
        foreignFields.style.display = 'none';
    }
}

function saveStudent() {
    const studentType = document.getElementById('studentType').value;
    if (!studentType) {
        showNotification('Please select a student type', 'warning'); // Use custom notification
        return;
    }

    console.log("🚀 Saving student...");

    const student = {
        type: studentType,
        Name: document.getElementById('Name').value,
        studentId: document.getElementById('studentId').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        major: document.getElementById('major').value,
        year: document.getElementById('year').value,
        adviser: document.getElementById('adviser').value,
        funder: document.getElementById('funder').value,
        project: document.getElementById('project').value,
        budget: document.getElementById('budget').value
    };

    if (studentType === 'out_bound') {
        const nuSection = document.getElementById('nuFields');
        student.country = nuSection.querySelector('#country').value;
        student.university = nuSection.querySelector('#university').value;
        student.residence = nuSection.querySelector('#residence').value;
        student.passportNumber = nuSection.querySelector('#passportNumber').value;
        student.fromDate = nuSection.querySelector('#fromDate').value;
        student.toDate = nuSection.querySelector('#toDate').value;
        student.details = nuSection.querySelector('#details').value;
    } else if (studentType === 'in_bound') {
        const foreignSection = document.getElementById('foreignFields');
        student.country = foreignSection.querySelector('#country').value;
        student.university = foreignSection.querySelector('#university').value;
        student.residence = foreignSection.querySelector('#residence').value;
        student.passportNumber = foreignSection.querySelector('#passportNumber').value;
        student.fromDate = foreignSection.querySelector('#fromDate').value;
        student.toDate = foreignSection.querySelector('#toDate').value;
        student.details = foreignSection.querySelector('#details').value;
    }

    console.log("📦 Student data:", student);
    console.log("📤 Sending data to PHP:", JSON.stringify(student));

    fetch('submit.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(student)
    })
        .then(res => res.json())
        .then(data => {
            console.log("📬 Response:", data);
            if (data.status === "success") {
                showNotification("✅ Student data saved successfully!", 'success'); // Use custom notification
                document.getElementById('studentForm').reset();
                document.getElementById('studentType').value = '';
                toggleFields();
                updateStats();
            } else {
                showNotification("❌ Error: " + data.message, 'danger'); // Use custom notification
            }
        })
        .catch(err => {
            console.error("❌ Fetch error:", err);
            showNotification("⚠️ An error occurred while saving: " + err.message, 'danger'); // Use custom notification
        });
}

function loadData(type) {
    currentDataType = type;

    fetch(`view.php?type=${type}`)
        .then(response => response.json())
        .then(data => {
            if (data.status === "success" && Array.isArray(data.students)) {
                // Remove the incorrect type mapping here, as it should come from the DB
                students = data.students;
                filteredData = students; // Start with all students for the selected type
                displayData(filteredData);
            } else {
                showNotification('Failed to load data', 'danger');
                console.error("Invalid students data:", data);
            }
        })
        .catch(error => {
            console.error("Fetch error:", error);
            showNotification('Error loading data', 'danger');
        });

    const title = type === 'out_bound' ? 'Out Bound Students Data' : 'In Bound Students Data';
    document.getElementById('dataTitle').innerHTML = `<i class="fas fa-table me-2"></i>${title}`;
}

function displayData(data) {
    const container = document.getElementById('dataContainer');

    if (data.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-inbox fa-3x text-muted mb-3"></i>
                <p class="text-muted">No ${currentDataType.replace('_', ' ')} records found</p>
            </div>
        `;
        return;
    }

    let tableHTML = '<div class="table-responsive"><table class="table table-hover">';

    // Table header
    tableHTML += `
    <thead>
        <tr>
            <th>Name</th>
            <th>Student ID</th>
            <th>Major</th>
            <th>Year</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
        </tr>
    </thead>
`;

    tableHTML += '<tbody>';

    data.forEach(student => {
        tableHTML += `
        <tr>
            <td><strong>${student.Name}</strong></td>
            <td>${student.studentId || '-'}</td>
            <td>${student.major || '-'}</td>
            <td>${student.year || '-'}</td>
            <td>${student.email}</td>
            <td>${student.phone || '-'}</td>
            <td>
                <button class="btn btn-primary btn-sm mr-1" onclick="editStudent(${student.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteStudent(${student.id})">
                    <i class="fas fa-trash"></i>
                </button>
                <button class="btn btn-info btn-sm" onclick="showStudentView(${student.id})">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        </tr>
    `;
    });

    tableHTML += '</tbody></table></div>';
    container.innerHTML = tableHTML;
}

function filterData() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (!currentDataType) return;

    const typeData = students.filter(s => s.type === currentDataType); // Filter based on the 'type' attribute from the DB

    if (searchTerm === '') {
        filteredData = typeData;
    } else {
        filteredData = typeData.filter(student =>
            student.Name.toLowerCase().includes(searchTerm) ||
            student.studentId?.toLowerCase().includes(searchTerm) ||
            student.email.toLowerCase().includes(searchTerm) ||
            student.phone?.toLowerCase().includes(searchTerm) ||
            student.faculty?.toLowerCase().includes(searchTerm) || // Assuming 'faculty' might be present for some
            student.major?.toLowerCase().includes(searchTerm) ||
            student.funder?.toLowerCase().includes(searchTerm) ||
            student.adviser?.toLowerCase().includes(searchTerm) ||
            student.project?.toLowerCase().includes(searchTerm) ||
            student.budget?.toLowerCase().includes(searchTerm) ||
            student.university?.toLowerCase().includes(searchTerm) ||
            student.residence?.toLowerCase().includes(searchTerm) ||
            student.fromDate?.toLowerCase().includes(searchTerm) ||
            student.toDate?.toLowerCase().includes(searchTerm) ||
            student.year?.toLowerCase().includes(searchTerm) ||
            student.country?.toLowerCase().includes(searchTerm) ||
            student.passportNumber?.toLowerCase().includes(searchTerm) ||
            student.details?.toLowerCase().includes(searchTerm)
        );
    }

    displayData(filteredData);
}

function editStudent(id) {
    const student = students.find(s => s.id == id); // Use == for loose comparison if id might be string/number mismatch
    if (!student) {
        console.warn(`Student with ID ${id} not found for editing.`);
        return;
    }

    document.getElementById('editId').value = id;

    let fieldsHTML = `
        <div class="row">
            <div class="col-md-6 mb-3">
                <label class="form-label">Name</label>
                <input type="text" class="form-control" id="editName" value="${student.Name || ''}" required>
            </div>
            <div class="col-md-6 mb-3">
                <label class="form-label">Student ID</label>
                <input type="text" class="form-control" id="editStudentId" value="${student.studentId || ''}" required>
            </div>
        </div>
        <div class="row">
            <div class="col-md-6 mb-3">
                <label class="form-label">Email</label>
                <input type="email" class="form-control" id="editEmail" value="${student.email || ''}" required>
            </div>
            <div class="col-md-6 mb-3">
                <label class="form-label">Phone</label>
                <input type="tel" class="form-control" id="editPhone" value="${student.phone || ''}">
            </div>
        </div>

        <div class="row">
            <div class="col-md-6 mb-3">
                <label class="form-label">Major</label>
                <input type="text" class="form-control" id="editMajor" value="${student.major || ''}" required>
            </div>
            <div class="col-md-6 mb-3">
                <label class="form-label">Year</label>
                <input type="number" class="form-control" id="editYear" value="${student.year || ''}" required>
            </div>
        </div>

        <div class="row">
            <div class="col-md-6 mb-3">
                <label class="form-label">Adviser</label>
                <input type="text" class="form-control" id="editAdviser" value="${student.adviser || ''}" required>
            </div>
            <div class="col-md-6 mb-3">
                <label class="form-label">Funder</label>
                <input type="text" class="form-control" id="editFunder" value="${student.funder || ''}" required>
            </div>
        </div>

        <div class="row">
            <div class="col-md-6 mb-3">
                <label class="form-label">Project</label>
                <input type="text" class="form-control" id="editProject" value="${student.project || ''}" required>
            </div>
            <div class="col-md-6 mb-3">
                <label class="form-label">Budget</label>
                <input type="number" class="form-control" id="editBudget" value="${student.budget || ''}" required>
            </div>
        </div>
    `;

    if (student.type === 'out_bound') {
        fieldsHTML += `
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">Country to go to : </label>
                    <input type="text" class="form-control" id="editCountry" value="${student.country || ''}">
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">University to go to : </label>
                    <input type="text" class="form-control" id="editUniversity" value="${student.university || ''}">
                </div>
            </div>

            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">Residence</label>
                    <input type="text" class="form-control" id="editResidence" value="${student.residence || ''}">
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">Passport Number</label>
                    <input type="text" class="form-control" id="editPassportNumber" value="${student.passportNumber || ''}">
                </div>
            </div>

            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">From Date</label>
                    <input type="text" class="form-control" id="editFromDate" value="${student.fromDate || ''}">
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">To Date</label>
                    <input type="text" class="form-control" id="editToDate" value="${student.toDate || ''}">
                </div>
            </div>
            <div class="row">
                <div class="mb-3">
                    <label class="form-label">More Details</label>
                    <input type="text" class="form-control" id="editDetails" value="${student.details || ''}">
                </div>
            </div>
        `;
    } else if (student.type === 'in_bound') {
        fieldsHTML += `
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">From Country : </label>
                    <input type="text" class="form-control" id="editCountry" value="${student.country || ''}">
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">From University : </label>
                    <input type="text" class="form-control" id="editUniversity" value="${student.university || ''}">
                </div>
            </div>

            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">Residence</label>
                    <input type="text" class="form-control" id="editResidence" value="${student.residence || ''}">
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">Passport Number</label>
                    <input type="text" class="form-control" id="editPassportNumber" value="${student.passportNumber || ''}">
                </div>
            </div>

            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">From Date</label>
                    <input type="text" class="form-control" id="editFromDate" value="${student.fromDate || ''}">
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">To Date</label>
                    <input type="text" class="form-control" id="editToDate" value="${student.toDate || ''}">
                </div>
            </div>
            <div class="row">
                <div class="mb-3">
                    <label class="form-label">More Details</label>
                    <input type="text" class="form-control" id="editDetails" value="${student.details || ''}">
                </div>
            </div>
        `;
    }

    document.getElementById('editFields').innerHTML = fieldsHTML;
    const editModal = new bootstrap.Modal(document.getElementById('editModal'));
    editModal.show();

    // Re-initialize flatpickr AFTER the elements are added to the DOM
    flatpickr("#editFromDate", {
        dateFormat: "d/m/Y"
    });
    flatpickr("#editToDate", {
        dateFormat: "d/m/Y"
    });
}

function updateStats() {
    fetch('view.php')
        .then(response => response.json())
        .then(data => {
            if (data.status === "success" && Array.isArray(data.students)) {
                const students = data.students;
                const nuCount = students.filter(s => s.type === 'out_bound').length;
                const foreignCount = students.filter(s => s.type === 'in_bound').length;

                document.getElementById('totalCount').textContent = students.length;
                document.getElementById('nuCount').textContent = nuCount;
                document.getElementById('foreignCount').textContent = foreignCount;
            } else {
                console.error("Error fetching stats:", data);
            }
        })
        .catch(error => {
            console.error("Error fetching stats:", error);
        });
}

function updateStudent() {
    const id = document.getElementById('editId').value;

    const updatedStudent = {
        id: id,
        Name: document.getElementById('editName').value,
        studentId: document.getElementById('editStudentId').value,
        email: document.getElementById('editEmail').value,
        phone: document.getElementById('editPhone').value,
        major: document.getElementById('editMajor').value,
        year: document.getElementById('editYear').value,
        adviser: document.getElementById('editAdviser').value,
        funder: document.getElementById('editFunder').value,
        project: document.getElementById('editProject').value,
        budget: document.getElementById('editBudget').value,
        country: document.getElementById('editCountry').value,
        university: document.getElementById('editUniversity').value,
        residence: document.getElementById('editResidence').value,
        passportNumber: document.getElementById('editPassportNumber').value,
        fromDate: document.getElementById('editFromDate').value,
        toDate: document.getElementById('editToDate').value,
        details: document.getElementById('editDetails').value
    };

    fetch('update.php', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedStudent)
    })
        .then(response => response.json())
        .then(data => {
            if (data.status === "success") {
                showNotification('Student updated successfully!', 'success');
                loadData(currentDataType); // Reload data for the currently selected type
                updateStats();
                bootstrap.Modal.getInstance(document.getElementById('editModal')).hide();
            } else {
                showNotification('Failed to update student: ' + data.message, 'danger'); // Show message from PHP
                console.error("Failed to update student:", data.message);
            }
        })
        .catch(error => {
            console.error("Update error:", error);
            showNotification('Error updating student: ' + error.message, 'danger'); // Show JS error message
        });
}

function deleteStudent(id) {
    // Replace alert/confirm with custom modal if needed, as per initial instructions
    if (confirm('Are you sure you want to delete this student record?')) {
        fetch(`delete.php?id=${id}`, {
            method: 'DELETE'
        })
            .then(response => response.json())
            .then(data => {
                if (data.status === "success") {
                    loadData(currentDataType);
                    updateStats();
                    showNotification('Student deleted successfully!', 'success');
                } else {
                    showNotification('Failed to delete student', 'danger');
                }
            })
            .catch(error => {
                console.error("Error deleting student:", error);
                showNotification('Error deleting student', 'danger');
            });
    }
}

function resetDataView() {
    currentDataType = '';
    document.getElementById('dataTitle').innerHTML = '<i class="fas fa-table me-2"></i>Select Data Type to View';
    document.getElementById('dataContainer').innerHTML = `
        <div class="text-center py-5">
            <i class="fas fa-database fa-3x text-muted mb-3"></i>
            <p class="text-muted">Select a data type above to view student records</p>
        </div>
    `;
    document.getElementById('searchInput').value = '';
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

function showStudentView(id) {
    const student = students.find(s => s.id == id); // Use loose comparison
    if (!student) {
        console.warn(`Student with ID ${id} not found for viewing.`);
        return;
    }

    console.log("🧪 Student in view:", student);

    document.getElementById('viewId').value = id;

    let fieldsHTML = `
        <div class="row">
            <div class="col-md-6 mb-3">
                <label class="form-label">Name</label>
                <input type="text" class="form-control" value="${student.Name || ''}" disabled>
            </div>
            <div class="col-md-6 mb-3">
                <label class="form-label">Student ID</label>
                <input type="text" class="form-control" value="${student.studentId || ''}" disabled>
            </div>
        </div>

        <div class="row">
            <div class="col-md-6 mb-3">
                <label class="form-label">Email</label>
                <input type="email" class="form-control" value="${student.email || ''}" disabled>
            </div>
            <div class="col-md-6 mb-3">
                <label class="form-label">Phone</label>
                <input type="tel" class="form-control" value="${student.phone || ''}" disabled>
            </div>
        </div>

        <div class="row">
            <div class="col-md-6 mb-3">
                <label class="form-label">Major</label>
                <input type="text" class="form-control" value="${student.major || ''}" disabled>
            </div>
            <div class="col-md-6 mb-3">
                <label class="form-label">Year</label>
                <input type="text" class="form-control" value="${student.year || ''}" disabled>
            </div>
        </div>

        <div class="row">
            <div class="col-md-6 mb-3">
                <label class="form-label">Adviser</label>
                <input type="text" class="form-control" value="${student.adviser || ''}" disabled>
            </div>
            <div class="col-md-6 mb-3">
                <label class="form-label">Funder</label>
                <input type="text" class="form-control" value="${student.funder || ''}" disabled>
            </div>
        </div>

        <div class="row">
            <div class="col-md-6 mb-3">
                <label class="form-label">Project</label>
                <input type="text" class="form-control" value="${student.project || ''}" disabled>
            </div>
            <div class="col-md-6 mb-3">
                <label class="form-label">Budget</label>
                <input type="text" class="form-control" value="${student.budget || ''}" disabled>
            </div>
        </div>
    `;

    if (student.type === 'out_bound') {
        fieldsHTML += `
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">Country to go to</label>
                    <input type="text" class="form-control" value="${student.country || ''}" disabled>
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">University to go to : </label>
                    <input type="text" class="form-control" value="${student.university || ''}" disabled>
                </div>
            </div>

            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">Residence</label>
                    <input type="text" class="form-control" value="${student.residence || ''}" disabled>
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">Passport Number</label>
                    <input type="text" class="form-control" value="${student.passportNumber || ''}" disabled>
                </div>
            </div>

            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">From Date</label>
                    <input type="text" class="form-control" value="${student.fromDate || ''}" disabled>
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">To Date</label>
                    <input type="text" class="form-control" value="${student.toDate || ''}" disabled>
                </div>
            </div>

            <div class="row">
                <div class="mb-3">
                    <label class="form-label">More Details</label>
                    <input type="text" class="form-control" value="${student.details || ''}" disabled>
                </div>
            </div>
        `;
    } else if (student.type === 'in_bound') {
        fieldsHTML += `
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">From Country</label>
                    <input type="text" class="form-control" value="${student.country || ''}" disabled>
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">From University</label>
                    <input type="text" class="form-control" value="${student.university || ''}" disabled>
                </div>
            </div>

            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">Residence</label>
                    <input type="text" class="form-control" value="${student.residence || ''}" disabled>
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">Passport Number</label>
                    <input type="text" class="form-control" value="${student.passportNumber || ''}" disabled>
                </div>
            </div>

            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">From Date</label>
                    <input type="text" class="form-control" value="${student.fromDate || ''}" disabled>
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">To Date</label>
                    <input type="text" class="form-control" value="${student.toDate || ''}" disabled>
                </div>
            </div>

            <div class="row">
                <div class="mb-3">
                    <label class="form-label">More Details</label>
                    <input type="text" class="form-control" value="${student.details || ''}" disabled>
                </div>
            </div>
        `;
    }

    document.getElementById('viewFields').innerHTML = fieldsHTML;
    const viewModal = new bootstrap.Modal(document.getElementById('viewModal'));
    viewModal.show();

    console.log("🧪 Student in view:", student);
    console.log("🧪 Student type:", student.type);
}



// chart


