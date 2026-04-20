package com.attendance.backend.service;

import com.attendance.backend.dto.AttendanceEntryRequest;
import com.attendance.backend.dto.AttendanceRequest;
import com.attendance.backend.dto.AttendanceResponse;
import com.attendance.backend.entity.Attendance;
import com.attendance.backend.entity.AttendanceStatus;
import com.attendance.backend.entity.Student;
import com.attendance.backend.exception.ResourceNotFoundException;
import com.attendance.backend.repository.AttendanceRepository;
import com.attendance.backend.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;

    public AttendanceService(AttendanceRepository attendanceRepository, StudentRepository studentRepository) {
        this.attendanceRepository = attendanceRepository;
        this.studentRepository = studentRepository;
    }

    @Transactional
    public List<AttendanceResponse> markAttendance(AttendanceRequest request) {
        List<AttendanceResponse> responses = new ArrayList<>();
        for (AttendanceEntryRequest entry : request.getEntries()) {
            Student student = studentRepository.findById(entry.getStudentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Student not found for ID " + entry.getStudentId()));

            Attendance attendance = attendanceRepository.findByStudentAndAttendanceDate(student, request.getDate())
                    .orElseGet(Attendance::new);

            attendance.setStudent(student);
            attendance.setAttendanceDate(request.getDate());
            attendance.setStatus(AttendanceStatus.valueOf(entry.getStatus().name()));

            responses.add(toResponse(attendanceRepository.save(attendance)));
        }
        return responses;
    }

    @Transactional(readOnly = true)
    public List<AttendanceResponse> getAttendanceByDate(LocalDate date) {
        return attendanceRepository.findAllByAttendanceDateOrderByStudentNameAsc(date)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    private AttendanceResponse toResponse(Attendance attendance) {
        return new AttendanceResponse(
                attendance.getId(),
                attendance.getAttendanceDate().toString(),
                attendance.getStudent().getId(),
                attendance.getStudent().getName(),
                attendance.getStudent().getRollNumber(),
                attendance.getStudent().getDepartment(),
                attendance.getStatus().name()
        );
    }
}
