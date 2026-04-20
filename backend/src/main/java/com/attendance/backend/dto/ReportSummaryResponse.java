package com.attendance.backend.dto;

import java.util.List;

public class ReportSummaryResponse {

    private long totalStudents;
    private long totalRecords;
    private long totalPresent;
    private long totalAbsent;
    private long overallAttendanceRate;
    private List<DailyAttendanceReport> dailyStats;
    private List<StudentAttendanceReport> studentAttendance;

    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public long getTotalRecords() {
        return totalRecords;
    }

    public void setTotalRecords(long totalRecords) {
        this.totalRecords = totalRecords;
    }

    public long getTotalPresent() {
        return totalPresent;
    }

    public void setTotalPresent(long totalPresent) {
        this.totalPresent = totalPresent;
    }

    public long getTotalAbsent() {
        return totalAbsent;
    }

    public void setTotalAbsent(long totalAbsent) {
        this.totalAbsent = totalAbsent;
    }

    public long getOverallAttendanceRate() {
        return overallAttendanceRate;
    }

    public void setOverallAttendanceRate(long overallAttendanceRate) {
        this.overallAttendanceRate = overallAttendanceRate;
    }

    public List<DailyAttendanceReport> getDailyStats() {
        return dailyStats;
    }

    public void setDailyStats(List<DailyAttendanceReport> dailyStats) {
        this.dailyStats = dailyStats;
    }

    public List<StudentAttendanceReport> getStudentAttendance() {
        return studentAttendance;
    }

    public void setStudentAttendance(List<StudentAttendanceReport> studentAttendance) {
        this.studentAttendance = studentAttendance;
    }
}
