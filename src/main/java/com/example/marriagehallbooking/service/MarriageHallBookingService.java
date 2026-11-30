package com.example.marriagehallbooking.service;

import java.time.LocalDate;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.marriagehallbooking.entity.MarriageHallBooking;
import com.example.marriagehallbooking.exception.BookingConflictException;
import com.example.marriagehallbooking.exception.ResourceNotFoundException;
import com.example.marriagehallbooking.repository.MarriageHallBookingRepository;

@Service
@Transactional
public class MarriageHallBookingService {
    private final MarriageHallBookingRepository repository;
    public MarriageHallBookingService(MarriageHallBookingRepository repository) { this.repository = repository; }

    public MarriageHallBooking create(MarriageHallBooking booking) {
        if (repository.existsByHallNameIgnoreCaseAndEventDate(booking.getHallName(), booking.getEventDate()))
            throw new BookingConflictException("This hall is already booked for " + booking.getEventDate());
        return repository.save(booking);
    }
    @Transactional(readOnly = true)
    public List<MarriageHallBooking> getAll() { return repository.findAll(); }
    @Transactional(readOnly = true)
    public MarriageHallBooking getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + id)); }
    public MarriageHallBooking update(Long id, MarriageHallBooking updated) {
        MarriageHallBooking existing = getById(id);
        if (repository.existsByHallNameIgnoreCaseAndEventDateAndBookingIdNot(updated.getHallName(), updated.getEventDate(), id))
            throw new BookingConflictException("This hall is already booked for " + updated.getEventDate());
        existing.setCustomerName(updated.getCustomerName()); existing.setHallName(updated.getHallName());
        existing.setEventDate(updated.getEventDate()); existing.setHallCapacity(updated.getHallCapacity());
        existing.setRentAmount(updated.getRentAmount()); existing.setBookingStatus(updated.getBookingStatus());
        return repository.save(existing);
    }
    public void delete(Long id) { if (!repository.existsById(id)) throw new ResourceNotFoundException("Booking not found with ID: " + id); repository.deleteById(id); }
    @Transactional(readOnly = true)
    public List<MarriageHallBooking> searchByCustomer(String name) { return repository.findByCustomerNameContainingIgnoreCase(name); }
    @Transactional(readOnly = true)
    public List<MarriageHallBooking> searchByHall(String name) { return repository.findByHallNameIgnoreCase(name); }
    @Transactional(readOnly = true)
    public List<MarriageHallBooking> betweenDates(LocalDate start, LocalDate end) {
        if (end.isBefore(start)) throw new IllegalArgumentException("End date must not be before start date");
        return repository.findBookingsBetweenDates(start, end);
    }
}
