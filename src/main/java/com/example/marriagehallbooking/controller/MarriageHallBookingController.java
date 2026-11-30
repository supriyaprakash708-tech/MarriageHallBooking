package com.example.marriagehallbooking.controller;

import java.time.LocalDate;
import java.util.List;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import com.example.marriagehallbooking.entity.MarriageHallBooking;
import com.example.marriagehallbooking.service.MarriageHallBookingService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/bookings")
@Validated
public class MarriageHallBookingController {
    private final MarriageHallBookingService service;
    public MarriageHallBookingController(MarriageHallBookingService service) { this.service = service; }

    @PostMapping
    public ResponseEntity<MarriageHallBooking> create(@Valid @RequestBody MarriageHallBooking booking) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(booking));
    }
    @GetMapping public List<MarriageHallBooking> getAll() { return service.getAll(); }
    @GetMapping("/{id}") public MarriageHallBooking getById(@PathVariable Long id) { return service.getById(id); }
    @PutMapping("/{id}") public MarriageHallBooking update(@PathVariable Long id, @Valid @RequestBody MarriageHallBooking booking) { return service.update(id, booking); }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id) { service.delete(id); return ResponseEntity.noContent().build(); }
    @GetMapping("/search/customer") public List<MarriageHallBooking> searchCustomer(@RequestParam String name) { return service.searchByCustomer(name); }
    @GetMapping("/search/hall") public List<MarriageHallBooking> searchHall(@RequestParam String name) { return service.searchByHall(name); }
    @GetMapping("/search/date-range") public List<MarriageHallBooking> dateRange(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        return service.betweenDates(startDate, endDate);
    }
}
