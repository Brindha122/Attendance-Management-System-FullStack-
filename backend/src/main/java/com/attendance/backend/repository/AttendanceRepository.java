package com.attendance.backend.repository;

import com.attendance.backend.entity.Attendance;
import com.attendance.backend.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    List<Attendance> findAllByAttendanceDateOrderByStudentNameAsc(LocalDate attendanceDate);

    Optional<Attendance> findByStudentAndAttendanceDate(Student student, LocalDate attendanceDate);

    List<Attendance> findAllByOrderByAttendanceDateAscStudentNameAsc();

    void deleteAllByStudentId(Long studentId);
}
