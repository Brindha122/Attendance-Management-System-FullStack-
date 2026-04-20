package com.attendance.backend.controller;

import com.attendance.backend.dto.ReportSummaryResponse;
import com.attendance.backend.service.ReportService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/reports")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping
    public ReportSummaryResponse getReports() {
        return reportService.getSummary();
    }
}
