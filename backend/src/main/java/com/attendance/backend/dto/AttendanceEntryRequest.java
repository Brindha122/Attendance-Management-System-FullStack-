package com.attendance.backend.dto;

import jakarta.validation.constraints.NotNull;

public class AttendanceEntryRequest {

    @NotNull(message = "Student ID is required")
    private Long studentId;

    @NotNull(message = "Status is required")
    private AttendanceStatusValue status;

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public AttendanceStatusValue getStatus() {
        return status;
    }

    public void setStatus(AttendanceStatusValue status) {
        this.status = status;
    }
}
