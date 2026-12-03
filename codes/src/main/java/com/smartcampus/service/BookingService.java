
package com.smartcampus.service;

import com.smartcampus.dao.BookingDAO;
import com.smartcampus.model.Booking;

import java.sql.SQLException;
import java.util.List;

public class BookingService {

    private final BookingDAO bookingDAO;

    public BookingService() {
        this.bookingDAO = new BookingDAO();
    }

    // CREATE BOOKING
    public int createBooking(Booking booking) throws SQLException {

        if (booking == null) {
            throw new IllegalArgumentException("Booking cannot be null.");
        }

        if (booking.getUserId() <= 0) {
            throw new IllegalArgumentException("Invalid user ID.");
        }

        if (booking.getSlotId() <= 0) {
            throw new IllegalArgumentException("Invalid slot ID.");
        }

        

        return bookingDAO.createBookingAtomic(
                booking.getUserId(),
                booking.getSlotId(),
                booking.getBookingDate()
        );
    }

    // READ BOOKING BY ID
    public Booking getBooking(int bookingId) throws SQLException {

        if (bookingId <= 0) {
            throw new IllegalArgumentException("Booking ID must be greater than 0.");
        }

        return bookingDAO.getById(bookingId);
    }

    // READ ALL BOOKINGS
    public List<Booking> getAllBookings() throws SQLException {
        return bookingDAO.getAll();
    }

    // READ USER BOOKINGS
    public List<Booking> getUserBookings(int userId) throws SQLException {

        if (userId <= 0) {
            throw new IllegalArgumentException("User ID must be greater than 0.");
        }

        return bookingDAO.getBookingsByUser(userId);
    }

    // READ BOOKINGS BY STATUS
    public List<Booking> getBookingsByStatus(String status) throws SQLException {

        if (status == null || status.trim().isEmpty()) {
            throw new IllegalArgumentException("Booking status is required.");
        }

        return bookingDAO.getBookingsByStatus(status.trim());
    }

    // APPROVE BOOKING
    public void approveBooking(int bookingId) throws SQLException {

        if (bookingId <= 0) {
            throw new IllegalArgumentException("Invalid booking ID.");
        }

        bookingDAO.updateBookingStatus(bookingId, "approved");
    }

    // REJECT BOOKING
    public void rejectBooking(int bookingId) throws SQLException {

        if (bookingId <= 0) {
            throw new IllegalArgumentException("Invalid booking ID.");
        }

        bookingDAO.updateBookingStatus(bookingId, "rejected");
    }

    // CANCEL BOOKING
    public void cancelBooking(int bookingId) throws SQLException {

        if (bookingId <= 0) {
            throw new IllegalArgumentException("Invalid booking ID.");
        }

        bookingDAO.cancelBooking(bookingId);
    }

    // DELETE BOOKING
    public void deleteBooking(int bookingId) throws SQLException {

        if (bookingId <= 0) {
            throw new IllegalArgumentException("Invalid booking ID.");
        }

        bookingDAO.delete(bookingId);
    }
}
