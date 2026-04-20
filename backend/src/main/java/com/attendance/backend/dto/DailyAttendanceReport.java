package com.attendance.backend.dto;

public class DailyAttendanceReport {

    private String date;
    private long present;
    private long absent;

    public DailyAttendanceReport() {
    }

    public DailyAttendanceReport(String date, long present, long absent) {
        this.date = date;
        this.present = present;
        this.absent = absent;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public long getPresent() {
        return present;
    }

    public void setPresent(long present) {
        this.present = present;
    }

    public long getAbsent() {
        return absent;
    }

    public void setAbsent(long absent) {
        this.absent = absent;
    }
}
