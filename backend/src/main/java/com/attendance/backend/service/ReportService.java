package com.attendance.backend.service;

import com.attendance.backend.dto.DailyAttendanceReport;
import com.attendance.backend.dto.ReportSummaryResponse;
import com.attendance.backend.dto.StudentAttendanceReport;
import com.attendance.backend.entity.Attendance;
import com.attendance.backend.entity.AttendanceStatus;
import com.attendance.backend.entity.Student;
import com.attendance.backend.repository.AttendanceRepository;
import com.attendance.backend.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class ReportService {

    private final StudentRepository studentRepository;
    private final AttendanceRepository attendanceRepository;

    public ReportService(StudentRepository studentRepository, AttendanceRepository attendanceRepository) {
        this.studentRepository = studentRepository;
        this.attendanceRepository = attendanceRepository;
    }

    @Transactional(readOnly = true)
    public ReportSummaryResponse getSummary() {
        List<Student> students = studentRepository.findAll();
        List<Attendance> records = attendanceRepository.findAllByOrderByAttendanceDateAscStudentNameAsc();

        long totalPresent = records.stream().filter(record -> record.getStatus() == AttendanceStatus.PRESENT).count();
        long totalAbsent = records.stream().filter(record -> record.getStatus() == AttendanceStatus.ABSENT).count();

        Map<String, DailyAttendanceReport> dailyMap = new LinkedHashMap<>();
        for (Attendance record : records) {
            String date = record.getAttendanceDate().toString();
            DailyAttendanceReport dailyReport = dailyMap.computeIfAbsent(date, value -> new DailyAttendanceReport(value, 0, 0));
            if (record.getStatus() == AttendanceStatus.PRESENT) {
                dailyReport.setPresent(dailyReport.getPresent() + 1);
            } else {
                dailyReport.setAbsent(dailyReport.getAbsent() + 1);
            }
        }

        List<StudentAttendanceReport> studentAttendance = students.stream()
                .map(student -> buildStudentReport(student, records))
                .toList();

        ReportSummaryResponse response = new ReportSummaryResponse();
        response.setTotalStudents(students.size());
        response.setTotalRecords(records.size());
        response.setTotalPresent(totalPresent);
        response.setTotalAbsent(totalAbsent);
        response.setOverallAttendanceRate(records.isEmpty() ? 0 : Math.round((double) totalPresent * 100 / records.size()));
        response.setDailyStats(dailyMap.values().stream().toList());
        response.setStudentAttendance(studentAttendance);
        return response;
    }

    private StudentAttendanceReport buildStudentReport(Student student, List<Attendance> records) {
        long present = records.stream()
                .filter(record -> record.getStudent().getId().equals(student.getId()) && record.getStatus() == AttendanceStatus.PRESENT)
                .count();
        long absent = records.stream()
                .filter(record -> record.getStudent().getId().equals(student.getId()) && record.getStatus() == AttendanceStatus.ABSENT)
                .count();
        long total = present + absent;
        long percentage = total == 0 ? 0 : Math.round((double) present * 100 / total);

        return new StudentAttendanceReport(
                student.getId(),
                student.getName(),
                student.getRollNumber(),
                student.getDepartment(),
                present,
                absent,
                total,
                percentage
        );
    }
}
