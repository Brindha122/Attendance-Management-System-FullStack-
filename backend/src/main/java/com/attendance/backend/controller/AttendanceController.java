package com.attendance.backend.controller;

import com.attendance.backend.dto.AttendanceRequest;
import com.attendance.backend.dto.AttendanceResponse;
import com.attendance.backend.service.AttendanceService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/attendance")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @PostMapping
    public List<AttendanceResponse> markAttendance(@Valid @RequestBody AttendanceRequest request) {
        return attendanceService.markAttendance(request);
    }

    @GetMapping
    public List<AttendanceResponse> getAttendanceByDate(@RequestParam LocalDate date) {
        return attendanceService.getAttendanceByDate(date);
    }
}
