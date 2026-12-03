
<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Available Slots - Smart Campus</title>

    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            font-family: Arial, sans-serif;
            background: #f1f5f9;
            color: #0f172a;
        }

        .header {
            background: linear-gradient(135deg, #1d4ed8, #312e81);
            color: white;
            padding: 25px 7%;
        }

        .header h1 {
            font-size: 28px;
            margin-bottom: 8px;
        }

        .header p {
            color: #dbeafe;
        }

        .container {
            max-width: 1100px;
            margin: 35px auto;
            padding: 0 20px;
        }

        .top-section {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            flex-wrap: wrap;
            margin-bottom: 25px;
        }

        .top-section h2 {
            font-size: 25px;
            margin-bottom: 8px;
        }

        .top-section p {
            color: #64748b;
        }

        .date-box {
            background: white;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 12px 15px;
        }

        .date-box label {
            font-size: 13px;
            font-weight: bold;
            display: block;
            margin-bottom: 7px;
        }

        .date-box input {
            border: 1px solid #cbd5e1;
            border-radius: 7px;
            padding: 9px;
        }

        .resource-card {
            background: white;
            border-radius: 18px;
            padding: 25px;
            box-shadow: 0 8px 25px rgba(15, 23, 42, 0.06);
            margin-bottom: 25px;
        }

        .resource-card h3 {
            font-size: 20px;
            margin-bottom: 8px;
        }

        .resource-card p {
            color: #64748b;
            line-height: 1.6;
        }

        .slot-heading {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 12px;
            margin: 30px 0 18px;
        }

        .slot-heading h3 {
            font-size: 20px;
        }

        .available-label {
            color: #15803d;
            background: #dcfce7;
            padding: 7px 12px;
            border-radius: 20px;
            font-size: 13px;
            font-weight: bold;
        }

        .slots-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
        }

        .slot {
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            padding: 18px;
            transition: 0.2s;
        }

        .slot:hover {
            border-color: #2563eb;
            transform: translateY(-2px);
        }

        .slot input {
            accent-color: #2563eb;
            margin-right: 8px;
        }

        .slot label {
            cursor: pointer;
            font-weight: bold;
        }

        .slot p {
            color: #64748b;
            font-size: 13px;
            margin-top: 10px;
        }

        .slot.booked {
            background: #f8fafc;
            opacity: 0.65;
        }

        .slot.booked label {
            color: #64748b;
            cursor: not-allowed;
        }

        .booked-tag {
            color: #b91c1c;
            font-size: 12px;
            font-weight: bold;
            margin-top: 10px;
        }

        .footer-action {
            background: white;
            border-radius: 18px;
            padding: 25px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 20px;
            flex-wrap: wrap;
            box-shadow: 0 8px 25px rgba(15, 23, 42, 0.06);
        }

        .footer-action p {
            color: #64748b;
            margin-top: 6px;
        }

        .book-button {
            background: #2563eb;
            color: white;
            border: none;
            border-radius: 10px;
            padding: 14px 25px;
            font-size: 15px;
            font-weight: bold;
            cursor: pointer;
        }

        .book-button:hover {
            background: #1d4ed8;
        }

        .book-button:disabled {
            background: #94a3b8;
            cursor: not-allowed;
        }

        .message {
            margin-top: 15px;
            font-size: 14px;
            color: #2563eb;
        }

        .back-link {
            display: inline-block;
            margin-bottom: 20px;
            color: #2563eb;
            text-decoration: none;
            font-weight: bold;
        }

        @media (max-width: 750px) {
            .slots-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }

        @media (max-width: 480px) {
            .slots-grid {
                grid-template-columns: 1fr;
            }

            .header h1 {
                font-size: 23px;
            }

            .resource-card,
            .footer-action {
                padding: 18px;
            }
        }
    </style>
</head>

<body>

<header class="header">
    <h1>Smart Campus</h1>
    <p>Resource Booking System</p>
</header>

<main class="container">

    <a href="${pageContext.request.contextPath}/"
       class="back-link">
        &larr; Back to Dashboard
    </a>

    <div class="top-section">
        <div>
            <h2>Available Time Slots</h2>
            <p>Select a date and choose a suitable time slot.</p>
        </div>

        <div class="date-box">
            <label for="bookingDate">Booking Date</label>
            <input type="date" id="bookingDate" required>
        </div>
    </div>

    <section class="resource-card">
        <h3>Computer Lab 101</h3>
        <p>
            Resource ID: 101<br>
            Location: Academic Block<br>
            Capacity: 30 students
        </p>

        <div class="slot-heading">
            <h3>Select a time slot</h3>
            <span class="available-label">Sample availability</span>
        </div>

        <form id="slotForm">

            <div class="slots-grid">

                <div class="slot">
                    <label>
                        <input type="radio" name="slot" value="1">
                        09:00 AM - 10:00 AM
                    </label>
                    <p>Duration: 1 hour</p>
                </div>

                <div class="slot">
                    <label>
                        <input type="radio" name="slot" value="2">
                        10:00 AM - 11:00 AM
                    </label>
                    <p>Duration: 1 hour</p>
                </div>

                <div class="slot booked">
                    <label>
                        <input type="radio" disabled>
                        11:00 AM - 12:00 PM
                    </label>
                    <div class="booked-tag">Unavailable</div>
                </div>

                <div class="slot">
                    <label>
                        <input type="radio" name="slot" value="3">
                        12:00 PM - 01:00 PM
                    </label>
                    <p>Duration: 1 hour</p>
                </div>

                <div class="slot">
                    <label>
                        <input type="radio" name="slot" value="4">
                        02:00 PM - 03:00 PM
                    </label>
                    <p>Duration: 1 hour</p>
                </div>

                <div class="slot">
                    <label>
                        <input type="radio" name="slot" value="5">
                        03:00 PM - 04:00 PM
                    </label>
                    <p>Duration: 1 hour</p>
                </div>

            </div>

            <div class="message" id="message"></div>

            <div class="footer-action" style="margin-top: 25px;">
                <div>
                    <h3>Ready to continue?</h3>
                    <p>Choose a date and an available time slot.</p>
                </div>

                <button type="submit" class="book-button">
                    Continue to Booking
                </button>
            </div>

        </form>
    </section>

</main>

<script>
    const dateInput = document.getElementById("bookingDate");
    const slotForm = document.getElementById("slotForm");
    const message = document.getElementById("message");

    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localDate;
    dateInput.value = localDate;

    slotForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const selectedSlot = document.querySelector(
            'input[name="slot"]:checked'
        );

        if (!dateInput.value) {
            message.textContent = "Please select a booking date.";
            return;
        }

        if (!selectedSlot) {
            message.textContent = "Please select an available time slot.";
            return;
        }

        message.textContent =
            "Selected date: " + dateInput.value +
            " | Slot ID: " + selectedSlot.value +
            ". This sample page is not connected to the booking backend yet.";
    });
</script>

</body>
</html>
