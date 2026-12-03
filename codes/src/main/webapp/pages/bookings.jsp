
<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Bookings | Resource Hub</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: "Segoe UI", Arial, sans-serif;
        }

        body {
            background: #f1f5f9;
            color: #0f172a;
        }

        .layout {
            display: flex;
            min-height: 100vh;
        }

        /* Sidebar */

        .sidebar {
            width: 250px;
            background: #0f172a;
            color: white;
            padding: 25px 18px;
            display: flex;
            flex-direction: column;
        }

        .logo {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 5px 10px 30px;
            border-bottom: 1px solid #334155;
        }

        .logo-icon {
            width: 42px;
            height: 42px;
            background: #2563eb;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 23px;
        }

        .logo h2 {
            font-size: 18px;
        }

        .logo p {
            color: #94a3b8;
            font-size: 12px;
            margin-top: 3px;
        }

        .nav {
            margin-top: 25px;
            flex: 1;
        }

        .nav a {
            display: flex;
            align-items: center;
            gap: 12px;
            text-decoration: none;
            color: #cbd5e1;
            padding: 13px 15px;
            border-radius: 10px;
            margin-bottom: 8px;
            transition: 0.2s;
        }

        .nav a:hover {
            background: #1e293b;
            color: white;
        }

        .nav a.active {
            background: #2563eb;
            color: white;
        }

        .sidebar-bottom {
            border-top: 1px solid #334155;
            padding-top: 20px;
        }

        /* Main */

        .main {
            flex: 1;
            min-width: 0;
        }

        .topbar {
            background: white;
            padding: 22px 35px;
            border-bottom: 1px solid #e2e8f0;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
        }

        .topbar h1 {
            font-size: 23px;
        }

        .topbar p {
            color: #64748b;
            font-size: 13px;
            margin-top: 5px;
        }

        .user {
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .avatar {
            width: 42px;
            height: 42px;
            border-radius: 50%;
            background: #dbeafe;
            color: #1d4ed8;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        }

        .user-name {
            font-weight: 600;
            font-size: 14px;
        }

        .user-role {
            color: #64748b;
            font-size: 12px;
            margin-top: 3px;
        }

        .content {
            padding: 30px 35px;
        }

        .welcome {
            background: linear-gradient(120deg, #1d4ed8, #3b82f6);
            color: white;
            padding: 28px;
            border-radius: 18px;
            margin-bottom: 25px;
        }

        .welcome h2 {
            font-size: 25px;
            margin-bottom: 8px;
        }

        .welcome p {
            color: #dbeafe;
            font-size: 14px;
        }

        /* Statistics */

        .stats {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 18px;
            margin-bottom: 28px;
        }

        .stat-card {
            background: white;
            border: 1px solid #e2e8f0;
            border-radius: 15px;
            padding: 22px;
            box-shadow: 0 4px 12px rgba(15, 23, 42, 0.03);
        }

        .stat-label {
            color: #64748b;
            font-size: 13px;
            margin-bottom: 12px;
        }

        .stat-value {
            font-size: 30px;
            font-weight: 700;
        }

        .stat-icon {
            width: 40px;
            height: 40px;
            border-radius: 11px;
            background: #eff6ff;
            color: #2563eb;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            margin-bottom: 15px;
        }

        /* Booking Section */

        .booking-panel {
            background: white;
            border: 1px solid #e2e8f0;
            border-radius: 16px;
            overflow: hidden;
        }

        .panel-header {
            padding: 22px 25px;
            border-bottom: 1px solid #e2e8f0;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            flex-wrap: wrap;
        }

        .panel-header h2 {
            font-size: 19px;
        }

        .panel-header p {
            color: #64748b;
            font-size: 13px;
            margin-top: 5px;
        }

        .filters {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
        }

        .search,
        .filter {
            border: 1px solid #cbd5e1;
            border-radius: 9px;
            padding: 10px 12px;
            font-size: 13px;
            outline: none;
            background: white;
        }

        .search:focus,
        .filter:focus {
            border-color: #2563eb;
        }

        .table-wrap {
            overflow-x: auto;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            min-width: 750px;
        }

        th {
            background: #f8fafc;
            color: #64748b;
            text-align: left;
            font-size: 12px;
            font-weight: 600;
            padding: 15px 20px;
        }

        td {
            padding: 18px 20px;
            border-bottom: 1px solid #f1f5f9;
            font-size: 13px;
        }

        tbody tr:hover {
            background: #f8fafc;
        }

        .resource-name {
            font-weight: 600;
            color: #0f172a;
        }

        .resource-type {
            color: #64748b;
            font-size: 12px;
            margin-top: 5px;
        }

        .status {
            display: inline-block;
            padding: 6px 10px;
            border-radius: 20px;
            font-size: 11px;
            font-weight: 600;
        }

        .confirmed {
            background: #dcfce7;
            color: #166534;
        }

        .pending {
            background: #fef3c7;
            color: #92400e;
        }

        .cancelled {
            background: #fee2e2;
            color: #991b1b;
        }

        .actions {
            display: flex;
            gap: 8px;
        }

        .btn {
            border: none;
            padding: 8px 11px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 12px;
            font-weight: 600;
            transition: 0.2s;
        }

        .btn-view {
            background: #eff6ff;
            color: #1d4ed8;
        }

        .btn-view:hover {
            background: #dbeafe;
        }

        .btn-cancel {
            background: #fff1f2;
            color: #be123c;
        }

        .btn-cancel:hover {
            background: #ffe4e6;
        }

        .empty-state {
            display: none;
            text-align: center;
            padding: 40px 20px;
            color: #64748b;
        }

        .footer {
            text-align: center;
            padding: 25px;
            color: #94a3b8;
            font-size: 12px;
        }

        /* Responsive */

        @media (max-width: 1100px) {
            .stats {
                grid-template-columns: repeat(2, 1fr);
            }

            .content {
                padding: 25px;
            }

            .topbar {
                padding: 20px 25px;
            }
        }

        @media (max-width: 750px) {
            .sidebar {
                width: 70px;
                padding: 20px 10px;
            }

            .logo {
                justify-content: center;
                padding: 5px 0 25px;
            }

            .logo-text,
            .nav-text,
            .sidebar-bottom .nav-text {
                display: none;
            }

            .nav a {
                justify-content: center;
                padding: 14px 8px;
            }

            .topbar {
                padding: 18px;
            }

            .topbar h1 {
                font-size: 19px;
            }

            .user-info {
                display: none;
            }

            .content {
                padding: 18px;
            }

            .welcome {
                padding: 22px;
            }

            .welcome h2 {
                font-size: 21px;
            }

            .stats {
                gap: 12px;
            }

            .stat-card {
                padding: 16px;
            }

            .stat-value {
                font-size: 25px;
            }

            .panel-header {
                padding: 18px;
            }

            .filters {
                width: 100%;
            }

            .search {
                flex: 1;
                min-width: 120px;
            }
        }

        @media (max-width: 420px) {
            .stats {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>

<body>

<div class="layout">

    <!-- Sidebar -->

    <aside class="sidebar">

        <div class="logo">
            <div class="logo-icon">🎓</div>

            <div class="logo-text">
                <h2>Resource Hub</h2>
                <p>Campus Booking</p>
            </div>
        </div>

        <nav class="nav">

            <a href="index.jsp">
                <span>▦</span>
                <span class="nav-text">Dashboard</span>
            </a>

            <a href="resources">
                <span>🏢</span>
                <span class="nav-text">Resources</span>
            </a>

            <a href="Bookings.jsp" class="active">
                <span>▤</span>
                <span class="nav-text">My Bookings</span>
            </a>

            <a href="calendar">
                <span>▣</span>
                <span class="nav-text">Calendar</span>
            </a>

            <a href="notifications">
                <span>♧</span>
                <span class="nav-text">Notifications</span>
            </a>

        </nav>

        <div class="sidebar-bottom">

            <a href="settings" class="nav">
                <span>⚙</span>
                <span class="nav-text">Settings</span>
            </a>

            <a href="profile" class="nav">
                <span>♙</span>
                <span class="nav-text">Profile</span>
            </a>

        </div>

    </aside>


    <!-- Main Content -->

    <main class="main">

        <header class="topbar">

            <div>
                <h1>My Bookings</h1>
                <p>Manage your campus resource reservations</p>
            </div>

            <div class="user">

                <div class="avatar">S</div>

                <div class="user-info">
                    <div class="user-name">Student</div>
                    <div class="user-role">Campus Member</div>
                </div>

            </div>

        </header>


        <section class="content">

            <div class="welcome">
                <h2>Your Bookings</h2>
                <p>View your reservations, check booking status, and manage your schedule.</p>
            </div>


            <!-- Statistics -->

            <div class="stats">

                <div class="stat-card">
                    <div class="stat-icon">▤</div>
                    <div class="stat-label">Total Bookings</div>
                    <div class="stat-value" id="totalCount">4</div>
                </div>

                <div class="stat-card">
                    <div class="stat-icon">✓</div>
                    <div class="stat-label">Confirmed</div>
                    <div class="stat-value" id="confirmedCount">2</div>
                </div>

                <div class="stat-card">
                    <div class="stat-icon">◷</div>
                    <div class="stat-label">Pending</div>
                    <div class="stat-value" id="pendingCount">1</div>
                </div>

                <div class="stat-card">
                    <div class="stat-icon">▣</div>
                    <div class="stat-label">Cancelled</div>
                    <div class="stat-value" id="cancelledCount">1</div>
                </div>

            </div>


            <!-- Booking Table -->

            <div class="booking-panel">

                <div class="panel-header">

                    <div>
                        <h2>Booking History</h2>
                        <p>All your resource reservations</p>
                    </div>

                    <div class="filters">

                        <input
                            type="text"
                            class="search"
                            id="searchInput"
                            placeholder="Search resource..."
                        >

                        <select class="filter" id="statusFilter">
                            <option value="all">All Status</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="pending">Pending</option>
                            <option value="cancelled">Cancelled</option>
                        </select>

                    </div>

                </div>


                <div class="table-wrap">

                    <table>
                        <thead>
                            <tr>
                                <th>RESOURCE</th>
                                <th>DATE</th>
                                <th>TIME</th>
                                <th>STATUS</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>

                        <tbody id="bookingTable">

                            <tr data-status="confirmed">
                                <td>
                                    <div class="resource-name">Computer Lab 101</div>
                                    <div class="resource-type">Computer Lab</div>
                                </td>
                                <td>2026-12-05</td>
                                <td>10:00 AM - 12:00 PM</td>
                                <td>
                                    <span class="status confirmed">Confirmed</span>
                                </td>
                                <td>
                                    <div class="actions">
                                        <button class="btn btn-view" onclick="viewBooking(this)">View</button>
                                        <button class="btn btn-cancel" onclick="cancelBooking(this)">Cancel</button>
                                    </div>
                                </td>
                            </tr>

                            <tr data-status="pending">
                                <td>
                                    <div class="resource-name">Seminar Hall A</div>
                                    <div class="resource-type">Hall</div>
                                </td>
                                <td>2026-12-08</td>
                                <td>01:00 PM - 03:00 PM</td>
                                <td>
                                    <span class="status pending">Pending</span>
                                </td>
                                <td>
                                    <div class="actions">
                                        <button class="btn btn-view" onclick="viewBooking(this)">View</button>
                                        <button class="btn btn-cancel" onclick="cancelBooking(this)">Cancel</button>
                                    </div>
                                </td>
                            </tr>

                            <tr data-status="confirmed">
                                <td>
                                    <div class="resource-name">Library Study Room</div>
                                    <div class="resource-type">Study Room</div>
                                </td>
                                <td>2026-12-10</td>
                                <td>09:00 AM - 10:00 AM</td>
                                <td>
                                    <span class="status confirmed">Confirmed</span>
                                </td>
                                <td>
                                    <div class="actions">
                                        <button class="btn btn-view" onclick="viewBooking(this)">View</button>
                                        <button class="btn btn-cancel" onclick="cancelBooking(this)">Cancel</button>
                                    </div>
                                </td>
                            </tr>

                            <tr data-status="cancelled">
                                <td>
                                    <div class="resource-name">Conference Room B</div>
                                    <div class="resource-type">Meeting Room</div>
                                </td>
                                <td>2026-12-01</td>
                                <td>02:00 PM - 04:00 PM</td>
                                <td>
                                    <span class="status cancelled">Cancelled</span>
                                </td>
                                <td>
                                    <div class="actions">
                                        <button class="btn btn-view" onclick="viewBooking(this)">View</button>
                                    </div>
                                </td>
                            </tr>

                        </tbody>
                    </table>

                    <div class="empty-state" id="emptyState">
                        No bookings found matching your search.
                    </div>

                </div>

            </div>


            <div class="footer">
                © 2026 Resource Hub · Smart Campus Resource Booking System
            </div>

        </section>

    </main>

</div>


<script>
    const searchInput = document.getElementById("searchInput");
    const statusFilter = document.getElementById("statusFilter");
    const bookingRows = Array.from(
        document.querySelectorAll("#bookingTable tr")
    );

    function updateCounts() {
        const statuses = bookingRows.map(
            row => row.dataset.status
        );

        document.getElementById("totalCount").textContent =
            statuses.length;

        document.getElementById("confirmedCount").textContent =
            statuses.filter(status => status === "confirmed").length;

        document.getElementById("pendingCount").textContent =
            statuses.filter(status => status === "pending").length;

        document.getElementById("cancelledCount").textContent =
            statuses.filter(status => status === "cancelled").length;
    }

    function filterBookings() {
        const searchValue = searchInput.value.toLowerCase();
        const selectedStatus = statusFilter.value;

        let visibleCount = 0;

        bookingRows.forEach(row => {
            const resourceName = row
                .querySelector(".resource-name")
                .textContent.toLowerCase();

            const status = row.dataset.status;

            const matchesSearch =
                resourceName.includes(searchValue);

            const matchesStatus =
                selectedStatus === "all" ||
                status === selectedStatus;

            const visible = matchesSearch && matchesStatus;

            row.style.display = visible ? "" : "none";

            if (visible) {
                visibleCount++;
            }
        });

        document.getElementById("emptyState").style.display =
            visibleCount === 0 ? "block" : "none";
    }

    function viewBooking(button) {
        const row = button.closest("tr");
        const resource = row.querySelector(".resource-name").textContent;
        const date = row.cells[1].textContent;
        const time = row.cells[2].textContent;
        const status = row.dataset.status;

        alert(
            "Booking Details\n\n" +
            "Resource: " + resource + "\n" +
            "Date: " + date + "\n" +
            "Time: " + time + "\n" +
            "Status: " + status
        );
    }

    function cancelBooking(button) {
        const row = button.closest("tr");

        if (row.dataset.status === "cancelled") {
            alert("This booking is already cancelled.");
            return;
        }

        const resource = row.querySelector(".resource-name").textContent;

        const confirmed = confirm(
            "Cancel your booking for " + resource + "?"
        );

        if (!confirmed) {
            return;
        }

        row.dataset.status = "cancelled";

        const statusElement = row.querySelector(".status");
        statusElement.textContent = "Cancelled";
        statusElement.className = "status cancelled";

        button.remove();

        updateCounts();
        filterBookings();

        alert("Demo: Booking marked as cancelled on this page.");
    }

    searchInput.addEventListener("input", filterBookings);
    statusFilter.addEventListener("change", filterBookings);

    updateCounts();
</script>

</body>
</html>
