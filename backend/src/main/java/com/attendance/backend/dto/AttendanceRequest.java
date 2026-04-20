package com.attendance.backend.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.util.List;

public class AttendanceRequest {

    @NotNull(message = "Attendance date is required")
    private LocalDate date;

    @Valid
    @NotEmpty(message = "Attendance entries are required")
    private List<AttendanceEntryRequest> entries;

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public List<AttendanceEntryRequest> getEntries() {
        return entries;
    }

    public void setEntries(List<AttendanceEntryRequest> entries) {
        this.entries = entries;
    }
}
