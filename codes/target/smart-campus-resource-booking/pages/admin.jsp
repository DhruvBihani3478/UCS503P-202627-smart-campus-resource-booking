
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard | Smart Campus</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: "Segoe UI", Arial, sans-serif;
            background: #f4f7fb;
            color: #172033;
        }

        a {
            text-decoration: none;
            color: inherit;
        }

        button {
            font-family: inherit;
            cursor: pointer;
        }

        .layout {
            display: flex;
            min-height: 100vh;
        }

        /* Sidebar */
        .sidebar {
            width: 250px;
            background: #101c36;
            color: white;
            padding: 25px 16px;
            display: flex;
            flex-direction: column;
            flex-shrink: 0;
        }

        .brand {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 0 12px 30px;
            border-bottom: 1px solid #26334e;
        }

        .brand-icon {
            width: 42px;
            height: 42px;
            border-radius: 12px;
            background: linear-gradient(135deg, #3b82f6, #6366f1);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 22px;
        }

        .brand h2 {
            font-size: 17px;
            font-weight: 700;
        }

        .brand p {
            font-size: 11px;
            color: #aab6cc;
            margin-top: 4px;
        }

        .nav-title {
            color: #7f8da8;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
            padding: 25px 12px 12px;
        }

        .nav-link {
            display: flex;
            align-items: center;
            gap: 13px;
            padding: 13px 14px;
            border-radius: 10px;
            color: #c4cee0;
            font-size: 14px;
            margin-bottom: 5px;
            transition: 0.2s;
        }

        .nav-link:hover {
            background: #1e2c49;
            color: white;
        }

        .nav-link.active {
            background: #2563eb;
            color: white;
            box-shadow: 0 5px 15px rgba(37, 99, 235, 0.25);
        }

        .nav-icon {
            width: 22px;
            text-align: center;
            font-size: 17px;
        }

        .sidebar-bottom {
            margin-top: auto;
            padding-top: 25px;
        }

        .admin-profile {
            display: flex;
            align-items: center;
            gap: 11px;
            padding: 15px 10px 5px;
            border-top: 1px solid #26334e;
        }

        .avatar {
            width: 38px;
            height: 38px;
            border-radius: 50%;
            background: #dbeafe;
            color: #1d4ed8;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
        }

        .admin-profile h4 {
            font-size: 13px;
        }

        .admin-profile p {
            font-size: 11px;
            color: #9baac2;
            margin-top: 4px;
        }

        /* Main */
        .main {
            flex: 1;
            min-width: 0;
        }

        .topbar {
            height: 78px;
            background: white;
            border-bottom: 1px solid #e5eaf2;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 35px;
        }

        .topbar h2 {
            font-size: 19px;
            font-weight: 700;
        }

        .topbar-right {
            display: flex;
            align-items: center;
            gap: 18px;
        }

        .topbar-date {
            color: #64748b;
            font-size: 13px;
        }

        .admin-badge {
            background: #eff6ff;
            color: #2563eb;
            border-radius: 8px;
            padding: 9px 13px;
            font-size: 12px;
            font-weight: 700;
        }

        .content {
            padding: 32px 35px;
            max-width: 1600px;
            margin: auto;
        }

        .welcome {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            margin-bottom: 28px;
        }

        .welcome h1 {
            font-size: 28px;
            font-weight: 800;
            letter-spacing: -0.5px;
        }

        .welcome p {
            margin-top: 8px;
            color: #64748b;
            font-size: 14px;
        }

        .welcome-button {
            border: none;
            border-radius: 10px;
            padding: 12px 18px;
            background: #2563eb;
            color: white;
            font-weight: 600;
            font-size: 13px;
            transition: 0.2s;
        }

        .welcome-button:hover {
            background: #1d4ed8;
        }

        /* Stats */
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 20px;
            margin-bottom: 28px;
        }

        .stat-card {
            background: white;
            border: 1px solid #e5eaf2;
            border-radius: 16px;
            padding: 22px;
            box-shadow: 0 3px 10px rgba(15, 23, 42, 0.02);
        }

        .stat-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .stat-label {
            font-size: 13px;
            color: #64748b;
            font-weight: 500;
        }

        .stat-icon {
            width: 43px;
            height: 43px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 21px;
        }

        .blue {
            background: #eff6ff;
            color: #2563eb;
        }

        .purple {
            background: #f3e8ff;
            color: #9333ea;
        }

        .orange {
            background: #fff7ed;
            color: #ea580c;
        }

        .green {
            background: #ecfdf5;
            color: #059669;
        }

        .stat-number {
            font-size: 30px;
            font-weight: 800;
            margin-top: 16px;
            color: #172033;
        }

        .stat-note {
            font-size: 12px;
            color: #94a3b8;
            margin-top: 8px;
        }

        /* Panels */
        .panels-grid {
            display: grid;
            grid-template-columns: minmax(0, 1.6fr) minmax(280px, 1fr);
            gap: 22px;
            margin-bottom: 28px;
        }

        .panel {
            background: white;
            border: 1px solid #e5eaf2;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 3px 10px rgba(15, 23, 42, 0.02);
        }

        .panel-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            padding: 22px 24px;
            border-bottom: 1px solid #edf1f7;
        }

        .panel-header h2 {
            font-size: 16px;
            font-weight: 700;
        }

        .panel-header p {
            font-size: 12px;
            color: #94a3b8;
            margin-top: 5px;
        }

        .view-link {
            color: #2563eb;
            font-size: 12px;
            font-weight: 700;
        }

        .view-link:hover {
            text-decoration: underline;
        }

        /* Table */
        .table-wrapper {
            overflow-x: auto;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            white-space: nowrap;
        }

        th {
            background: #f8fafc;
            color: #64748b;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            text-align: left;
            padding: 14px 22px;
        }

        td {
            padding: 17px 22px;
            border-bottom: 1px solid #edf1f7;
            font-size: 13px;
            color: #475569;
        }

        tbody tr:last-child td {
            border-bottom: none;
        }

        .resource-name {
            color: #172033;
            font-weight: 700;
        }

        .status {
            display: inline-block;
            padding: 6px 10px;
            border-radius: 20px;
            font-size: 11px;
            font-weight: 700;
        }

        .pending {
            background: #fff7ed;
            color: #c2410c;
        }

        .approved {
            background: #ecfdf5;
            color: #047857;
        }

        .action-button {
            border: 1px solid #dbeafe;
            background: #eff6ff;
            color: #2563eb;
            border-radius: 8px;
            padding: 7px 11px;
            font-size: 11px;
            font-weight: 700;
        }

        .action-button:hover {
            background: #dbeafe;
        }

        /* Resource overview */
        .resource-list {
            padding: 8px 24px 20px;
        }

        .resource-item {
            padding: 17px 0;
            border-bottom: 1px solid #edf1f7;
        }

        .resource-item:last-child {
            border-bottom: none;
        }

        .resource-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 11px;
        }

        .resource-row h3 {
            font-size: 13px;
            font-weight: 700;
        }

        .resource-row span {
            font-size: 12px;
            color: #64748b;
        }

        .progress-track {
            height: 7px;
            background: #edf2f8;
            border-radius: 20px;
            overflow: hidden;
        }

        .progress-fill {
            height: 100%;
            border-radius: 20px;
            background: #3b82f6;
        }

        .progress-fill.purple-fill {
            background: #8b5cf6;
        }

        .progress-fill.green-fill {
            background: #10b981;
        }

        .progress-fill.orange-fill {
            background: #f59e0b;
        }

        /* Activity */
        .activity-list {
            padding: 8px 24px 20px;
        }

        .activity-item {
            display: flex;
            gap: 13px;
            padding: 16px 0;
            border-bottom: 1px solid #edf1f7;
        }

        .activity-item:last-child {
            border-bottom: none;
        }

        .activity-dot {
            width: 35px;
            height: 35px;
            border-radius: 10px;
            background: #eff6ff;
            color: #2563eb;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }

        .activity-item p {
            font-size: 12px;
            line-height: 1.6;
            color: #475569;
        }

        .activity-item strong {
            color: #172033;
        }

        .activity-item small {
            display: block;
            margin-top: 5px;
            color: #94a3b8;
            font-size: 11px;
        }

        .footer {
            text-align: center;
            color: #94a3b8;
            font-size: 12px;
            padding: 25px 0 5px;
        }

        /* Responsive */
        @media (max-width: 1150px) {
            .stats-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }

            .panels-grid {
                grid-template-columns: 1fr;
            }
        }

        @media (max-width: 800px) {
            .sidebar {
                width: 75px;
                padding: 20px 10px;
            }

            .brand {
                justify-content: center;
                padding: 0 0 25px;
            }

            .brand-text,
            .nav-title,
            .nav-label,
            .admin-info {
                display: none;
            }

            .nav-link {
                justify-content: center;
                padding: 14px 8px;
            }

            .nav-icon {
                font-size: 20px;
            }

            .admin-profile {
                justify-content: center;
                padding: 15px 0 0;
            }

            .topbar {
                padding: 0 20px;
            }

            .content {
                padding: 25px 20px;
            }
        }

        @media (max-width: 550px) {
            .topbar {
                height: 65px;
            }

            .topbar h2 {
                font-size: 16px;
            }

            .topbar-date {
                display: none;
            }

            .welcome {
                align-items: flex-start;
                flex-direction: column;
            }

            .welcome h1 {
                font-size: 24px;
            }

            .stats-grid {
                grid-template-columns: 1fr;
                gap: 13px;
            }

            .stat-card {
                padding: 18px;
            }

            .stat-number {
                font-size: 26px;
            }

            .panel-header {
                padding: 18px;
            }

            .resource-list,
            .activity-list {
                padding-left: 18px;
                padding-right: 18px;
            }

            th,
            td {
                padding: 13px 16px;
            }
        }
    </style>
</head>

<body>

<div class="layout">

    <!-- Sidebar -->
    <aside class="sidebar">

        <div class="brand">
            <div class="brand-icon">🏫</div>

            <div class="brand-text">
                <h2>Smart Campus</h2>
                <p>Resource Booking</p>
            </div>
        </div>

        <div class="nav-title">Admin Menu</div>

        <nav>
            <a href="Admin.jsp" class="nav-link active">
                <span class="nav-icon">▦</span>
                <span class="nav-label">Dashboard</span>
            </a>

            <a href="resources" class="nav-link">
                <span class="nav-icon">▣</span>
                <span class="nav-label">Resources</span>
            </a>

            <a href="bookings" class="nav-link">
                <span class="nav-icon">▤</span>
                <span class="nav-label">Bookings</span>
            </a>

            <a href="users" class="nav-link">
                <span class="nav-icon">♙</span>
                <span class="nav-label">Users</span>
            </a>

            <a href="calendar" class="nav-link">
                <span class="nav-icon">▦</span>
                <span class="nav-label">Calendar</span>
            </a>

            <div class="nav-title">Account</div>

            <a href="profile" class="nav-link">
                <span class="nav-icon">◉</span>
                <span class="nav-label">Profile</span>
            </a>

            <a href="settings" class="nav-link">
                <span class="nav-icon">⚙</span>
                <span class="nav-label">Settings</span>
            </a>
        </nav>

        <div class="sidebar-bottom">
            <div class="admin-profile">
                <div class="avatar">A</div>

                <div class="admin-info">
                    <h4>Administrator</h4>
                    <p>System Admin</p>
                </div>
            </div>
        </div>

    </aside>

    <!-- Main Content -->
    <main class="main">

        <!-- Topbar -->
        <header class="topbar">
            <h2>Admin Dashboard</h2>

            <div class="topbar-right">
                <span class="topbar-date">Campus Management</span>
                <span class="admin-badge">ADMIN</span>
            </div>
        </header>

        <div class="content">

            <!-- Welcome -->
            <section class="welcome">
                <div>
                    <h1>Welcome, Administrator 👋</h1>
                    <p>Here's an overview of your campus resource booking system.</p>
                </div>

                <button
                    type="button"
                    class="welcome-button"
                    onclick="alert('Connect this button to your resource creation page.')"
                >
                    + Add Resource
                </button>
            </section>

            <!-- Statistics -->
            <section class="stats-grid">

                <div class="stat-card">
                    <div class="stat-top">
                        <span class="stat-label">Total Resources</span>
                        <div class="stat-icon blue">▣</div>
                    </div>

                    <div class="stat-number">24</div>
                    <p class="stat-note">Campus facilities</p>
                </div>

                <div class="stat-card">
                    <div class="stat-top">
                        <span class="stat-label">Total Bookings</span>
                        <div class="stat-icon purple">▤</div>
                    </div>

                    <div class="stat-number">186</div>
                    <p class="stat-note">Sample booking count</p>
                </div>

                <div class="stat-card">
                    <div class="stat-top">
                        <span class="stat-label">Pending Requests</span>
                        <div class="stat-icon orange">◷</div>
                    </div>

                    <div class="stat-number">12</div>
                    <p class="stat-note">Awaiting review</p>
                </div>

                <div class="stat-card">
                    <div class="stat-top">
                        <span class="stat-label">Registered Users</span>
                        <div class="stat-icon green">♙</div>
                    </div>

                    <div class="stat-number">320</div>
                    <p class="stat-note">Sample user count</p>
                </div>

            </section>

            <!-- Booking Requests and Resource Overview -->
            <section class="panels-grid">

                <!-- Pending Bookings -->
                <div class="panel">

                    <div class="panel-header">
                        <div>
                            <h2>Recent Booking Requests</h2>
                            <p>Sample requests awaiting admin review</p>
                        </div>

                        <a href="bookings" class="view-link">View all</a>
                    </div>

                    <div class="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Resource</th>
                                    <th>Student</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr>
                                    <td class="resource-name">Computer Lab 101</td>
                                    <td>Student A</td>
                                    <td>Sep 15</td>
                                    <td>
                                        <span class="status pending">Pending</span>
                                    </td>
                                    <td>
                                        <button
                                            type="button"
                                            class="action-button"
                                            onclick="alert('Demo only: connect to your booking approval servlet.')"
                                        >
                                            Review
                                        </button>
                                    </td>
                                </tr>

                                <tr>
                                    <td class="resource-name">Seminar Hall</td>
                                    <td>Student B</td>
                                    <td>Sep 18</td>
                                    <td>
                                        <span class="status pending">Pending</span>
                                    </td>
                                    <td>
                                        <button
                                            type="button"
                                            class="action-button"
                                            onclick="alert('Demo only: connect to your booking approval servlet.')"
                                        >
                                            Review
                                        </button>
                                    </td>
                                </tr>

                                <tr>
                                    <td class="resource-name">AI &amp; ML Lab</td>
                                    <td>Student C</td>
                                    <td>Sep 22</td>
                                    <td>
                                        <span class="status approved">Approved</span>
                                    </td>
                                    <td>
                                        <button
                                            type="button"
                                            class="action-button"
                                            onclick="alert('Demo only: connect to your booking details page.')"
                                        >
                                            Details
                                        </button>
                                    </td>
                                </tr>

                                <tr>
                                    <td class="resource-name">Conference Room</td>
                                    <td>Student D</td>
                                    <td>Sep 25</td>
                                    <td>
                                        <span class="status pending">Pending</span>
                                    </td>
                                    <td>
                                        <button
                                            type="button"
                                            class="action-button"
                                            onclick="alert('Demo only: connect to your booking approval servlet.')"
                                        >
                                            Review
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                </div>

                <!-- Resource Overview -->
                <div class="panel">

                    <div class="panel-header">
                        <div>
                            <h2>Resource Overview</h2>
                            <p>Sample booking activity</p>
                        </div>
                    </div>

                    <div class="resource-list">

                        <div class="resource-item">
                            <div class="resource-row">
                                <h3>Computer Labs</h3>
                                <span>75%</span>
                            </div>

                            <div class="progress-track">
                                <div class="progress-fill" style="width:75%"></div>
                            </div>
                        </div>

                        <div class="resource-item">
                            <div class="resource-row">
                                <h3>Seminar Halls</h3>
                                <span>60%</span>
                            </div>

                            <div class="progress-track">
                                <div class="progress-fill purple-fill" style="width:60%"></div>
                            </div>
                        </div>

                        <div class="resource-item">
                            <div class="resource-row">
                                <h3>Conference Rooms</h3>
                                <span>45%</span>
                            </div>

                            <div class="progress-track">
                                <div class="progress-fill green-fill" style="width:45%"></div>
                            </div>
                        </div>

                        <div class="resource-item">
                            <div class="resource-row">
                                <h3>Lecture Rooms</h3>
                                <span>35%</span>
                            </div>

                            <div class="progress-track">
                                <div class="progress-fill orange-fill" style="width:35%"></div>
                            </div>
                        </div>

                    </div>
                </div>

            </section>

            <!-- Recent Activity -->
            <section class="panel">

                <div class="panel-header">
                    <div>
                        <h2>Recent Activity</h2>
                        <p>Example system activity</p>
                    </div>
                </div>

                <div class="activity-list">

                    <div class="activity-item">
                        <div class="activity-dot">▤</div>

                        <div>
                            <p>
                                <strong>New booking request</strong>
                                received for Computer Lab 101.
                            </p>
                            <small>Sample activity</small>
                        </div>
                    </div>

                    <div class="activity-item">
                        <div class="activity-dot">▣</div>

                        <div>
                            <p>
                                <strong>Resource added</strong>
                                to the campus resource list.
                            </p>
                            <small>Sample activity</small>
                        </div>
                    </div>

                    <div class="activity-item">
                        <div class="activity-dot">♙</div>

                        <div>
                            <p>
                                <strong>New student account</strong>
                                registered in the system.
                            </p>
                            <small>Sample activity</small>
                        </div>
                    </div>

                </div>
            </section>

            <footer class="footer">
                Smart Campus Resource Booking System · Admin Dashboard
            </footer>

        </div>
    </main>

</div>

</body>
</html>
