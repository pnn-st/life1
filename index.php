<?php
require 'db.php';
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Data Management System</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">

    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Prompt:wght@400;600&display=swap" rel="stylesheet">

</head>

<body>
    <div class="container-fluid">
        <div class="main-container">
            <div class="header">
                <h1><i class="fas fa-graduation-cap me-3"></i>Student Exchange</h1>
                <p class="mb-0">Manage Student Exchange Data</p>
            </div>

            <div class="container-fluid p-4">
                <!-- Navigation -->
                <ul class="nav nav-pills justify-content-center mb-4" id="mainTabs">
                    <li class="nav-item">
                        <button class="nav-link active" id="entry-tab" onclick="showTab('entry')">
                            <i class="fas fa-plus-circle me-2"></i>Data Entry
                        </button>
                    </li>
                    <li class="nav-item">
                        <button class="nav-link" id="view-tab" onclick="showTab('view')">
                            <i class="fas fa-table me-2"></i>View Data
                        </button>
                    </li>
                </ul>

                <!-- Data Entry Section -->
                <div id="entry-section" class="fade-in">
                    <div class="row">
                        <div class="col-lg-8 mx-auto">
                            <div class="card">
                                <div class="card-header" style="background: var(--secondary-gradient); color: white;">
                                    <h4 class="mb-0"><i class="fas fa-user-plus me-2"></i>Add New Student</h4>
                                </div>
                                <div class="card-body p-4">
                                    <form id="studentForm">
                                        <div class="mb-4">
                                            <label class="form-label fw-bold">Exchange Type</label>
                                            <select class="form-select" id="studentType" onchange="toggleFields()">
                                                <option value="" selected>Select Type</option>
                                                <option value="out_bound">Out Bound</option>
                                                <option value="in_bound">In Bound</option>
                                            </select>
                                        </div>

                                        <div id="commonFields" style="display: none;">
                                            <div class="row">
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Name</label>
                                                    <input type="text" class="form-control" id="Name" name="Name"
                                                        required>
                                                </div>
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Student ID</label>
                                                    <input type="text" class="form-control" id="studentId">
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Email</label>
                                                    <input type="email" class="form-control" id="email" name="email"
                                                        required>
                                                </div>
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Phone</label>
                                                    <input type="Phone" class="form-control" id="phone">
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Major</label>
                                                    <input type="text" class="form-control" id="major" name="major"
                                                        required>
                                                </div>
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Year</label>
                                                    <select class="form-select" name="year" id="year">
                                                        <option value="" selected disabled></option>
                                                        <option value="1">1</option>
                                                        <option value="2">2</option>
                                                        <option value="3">3</option>
                                                        <option value="4">4</option>
                                                        <option value="5">5</option>
                                                        <option value="6">6</option>
                                                        <option value="7">7</option>
                                                        <option value="8">8</option>
                                                    </select>

                                                    <!-- <label class="form-label">Year</label>
                                                    <input type="number" class="form-control" id="year" name="year"
                                                        required> -->
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Advisor</label>
                                                    <input type="text" class="form-control" id="adviser" name="adviser"
                                                        required>
                                                </div>
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Funder</label>
                                                    <input type="text" class="form-control" id="funder" name="funder"
                                                        required>
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Project</label>
                                                    <select class="form-select" name="project" id="project" required>
                                                        <option value="" selected disabled></option>
                                                        <option value="BootCamp">Boot Camp</option>
                                                        <option value="Internship">Internship</option>
                                                        <option value="Co-op">Co-op</option>
                                                    </select>
                                                </div>
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Budget</label>
                                                    <input type="text" class="form-control" id="budget" name="budget"
                                                        required>
                                                </div>
                                            </div>

                                        </div>

                                        <div id="nuFields" style="display: none;">
                                            <div class="row">
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Host Country </label>
                                                    <input type="text" class="form-control" id="country" name="country"
                                                        required>
                                                </div>
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Host University</label>
                                                    <input type="text" class="form-control" id="university"
                                                        name="university" required>
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Residence</label>
                                                    <input type="text" class="form-control" id="residence"
                                                        name="residence" required>
                                                </div>
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Passport Number</label>
                                                    <input type="text" class="form-control" id="passportNumber">
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Duration : From Date</label>
                                                    <input type="date" class="form-control" id="fromDate"
                                                        name="fromDate" required>
                                                </div>
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Duration : To Date</label>
                                                    <input type="date" class="form-control" id="toDate" name="toDate"
                                                        required>
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="mb-3">
                                                    <label class="form-label">More Details</label>
                                                    <input type="text" class="form-control" id="details">
                                                </div>
                                            </div>



                                        </div>

                                        <div id="foreignFields" style="display: none;">
                                            <div class="row">
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">From Country</label>
                                                    <input type="text" class="form-control" id="country" name="country"
                                                        required>
                                                </div>
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">From University</label>
                                                    <input type="text" class="form-control" id="university"
                                                        name="university" required>
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Residence</label>
                                                    <input type="text" class="form-control" id="residence"
                                                        name="residence" required>
                                                </div>
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Passport Number</label>
                                                    <input type="text" class="form-control" id="passportNumber">
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Duration : From Date</label>
                                                    <input type="date" class="form-control" id="fromDate"
                                                        name="fromDate" required>
                                                </div>
                                                <div class="col-md-6 mb-3">
                                                    <label class="form-label">Duration : To Date</label>
                                                    <input type="date" class="form-control" id="toDate" name="toDate"
                                                        required>
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="mb-3">
                                                    <label class="form-label">More Details</label>
                                                    <input type="text" class="form-control" id="details">
                                                </div>
                                            </div>
                                        </div>

                                        <div class="text-center mt-4">
                                            <button type="submit" class="btn btn-gradient btn-lg">
                                                <i class="fas fa-save me-2"></i>Save Student Data
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>

                        <div class="col-lg-4">
                            <div class="stats-card mb-4">
                                <h3><i class="fas fa-users me-2"></i>Total Records</h3>
                                <h2 id="totalCount">0</h2>
                            </div>

                            <div class="card">
                                <div class="card-body text-center">
                                    <h5>Out Bound: <span id="nuCount" class="badge"
                                            style="background: var(--primary-gradient); color: white;">0</span></h5>
                                    <h5>In Bound: <span id="foreignCount" class="badge"
                                            style="background: var(--primary-gradient); color: white;">0</span></h5>
                                    <hr>
                                    <button class="btn btn-success-gradient" onclick="showTab('view')">
                                        <i class="fas fa-eye me-2"></i>View All Data
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Data Viewing Section -->
                <div id="view-section" style="display: none;">
                    <div class="row mb-4">
                        <div class="col-md-6">
                            <div class="btn-group" role="group">
                                <button class="btn btn-gradient" onclick="loadData('out_bound')">
                                    <i class="fas fa-graduation-cap me-2"></i>Out Bound
                                </button>
                                <button class="btn btn-gradient" onclick="loadData('in_bound')">
                                    <i class="fas fa-globe me-2"></i>In Bound
                                </button>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="search-box">
                                <i class="fas fa-search"></i>
                                <input type="text" class="form-control" id="searchInput"
                                    placeholder="Search students..." onkeyup="filterData()">
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header" style="background: var(--warning-gradient); color: white;">
                            <h4 class="mb-0" id="dataTitle"><i class="fas fa-table me-2"></i>Select Data Type to View
                            </h4>
                        </div>
                        <div class="card-body">
                            <div id="dataContainer">
                                <div class="text-center py-5">
                                    <i class="fas fa-database fa-3x text-muted mb-3"></i>
                                    <p class="text-muted">Select a data type above to view student records</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Edit Modal -->
    <div class="modal fade" id="editModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header" style="background: var(--primary-gradient); color: white;">
                    <h5 class="modal-title"><i class="fas fa-edit me-2"></i>Edit Student</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form id="editForm">
                        <input type="hidden" id="editId">
                        <div id="editFields"></div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="button" class="btn btn-success" onclick="updateStudent()">
                        <i class="fas fa-save me-2"></i>Update
                    </button>
                </div>
            </div>
        </div>
    </div>
    <div id="formStatus" class="alert d-none mt-3"></div>



    <div class="modal fade" id="viewModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header" style="background: var(--primary-gradient); color: white;">
                    <h5 class="modal-title"><i class="fas fa-eye me-2"></i>View Student</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form id="viewForm">
                        <input type="hidden" id="viewId">
                        <div id="viewFields"></div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                </div>
            </div>
        </div>
    </div>
    <div id="formStatus" class="alert d-none mt-3"></div>
    <!-- Chart -->

    <!-- ✅ ส่วน Filter -->
    <div class="filter-container">
        <label for="yearFilter" class="filter-label">Filter by Year:</label>
        <select id="yearFilter" class="filter-select">
            <option value="all">All</option>
        </select>
    </div>

    <!-- ✅ ส่วน Chart ทั้ง 2 อัน -->
    <div class="chart-row">
        <div class="chart-box">
            <h2 class="chart-title">Outbound</h2>
            <canvas id="outboundChart"></canvas>
        </div>
        <div class="chart-box">
            <h2 class="chart-title">Inbound</h2>
            <canvas id="inboundChart"></canvas>
        </div>
    </div>

    <!-- ✅ CSS -->
    <style>
        body {
            font-family: 'Prompt', sans-serif;
            margin: 0;
            padding: 40px 20px;
            box-sizing: border-box;
        }

        .filter-container {
            text-align: center;
            margin-bottom: 30px;
        }

        .filter-label {
            font-size: 1.2rem;
            font-weight: 600;
            margin-right: 10px;
        }

        .filter-select {
            padding: 10px 20px;
            font-size: 1rem;
            border-radius: 8px;
            border: 1px solid #ccc;
            min-width: 180px;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
        }

        .chart-row {
            display: flex;
            justify-content: center;
            align-items: stretch;
            gap: 40px;
            flex-wrap: wrap;
        }

        .chart-box {
            flex: 1 1 500px;
            background: #fff;
            padding: 25px 30px;
            border-radius: 16px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
            min-width: 400px;
            max-width: 600px;
            transition: transform 0.3s ease;
        }

        .chart-box:hover {
            transform: translateY(-5px);
        }

        .chart-title {
            text-align: center;
            font-size: 1.5rem;
            margin-bottom: 15px;
            color: #333;
        }
    </style>


    <!-- script -->
    <script src="script.js"></script>
    <script src="chart_grouped.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/js/bootstrap.bundle.min.js"></script>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css">
    <script src="https://cdn.jsdelivr.net/npm/flatpickr"></script>
    <script>

        ["#viewfromDate", "#viewtoDate", "#fromDate", "#toDate"].forEach(selector => {
            flatpickr(selector, { dateFormat: "d/m/Y" });
        });

    </script>

</body>

</html>