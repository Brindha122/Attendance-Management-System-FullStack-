package com.attendance.backend.service;

import com.attendance.backend.dto.StudentRequest;
import com.attendance.backend.dto.StudentResponse;
import com.attendance.backend.entity.Student;
import com.attendance.backend.exception.BadRequestException;
import com.attendance.backend.exception.ResourceNotFoundException;
import com.attendance.backend.repository.AttendanceRepository;
import com.attendance.backend.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final AttendanceRepository attendanceRepository;

    public StudentService(StudentRepository studentRepository, AttendanceRepository attendanceRepository) {
        this.studentRepository = studentRepository;
        this.attendanceRepository = attendanceRepository;
    }

    @Transactional(readOnly = true)
    public List<StudentResponse> getAllStudents() {
        return studentRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public StudentResponse createStudent(StudentRequest request) {
        String rollNumber = request.getRollNumber().trim();
        if (studentRepository.existsByRollNumberIgnoreCase(rollNumber)) {
            throw new BadRequestException("Roll number already exists");
        }

        Student student = new Student();
        student.setName(request.getName().trim());
        student.setRollNumber(rollNumber);
        student.setDepartment(request.getDepartment().trim());
        return toResponse(studentRepository.save(student));
    }

    @Transactional
    public StudentResponse updateStudent(Long id, StudentRequest request) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        String rollNumber = request.getRollNumber().trim();
        if (studentRepository.existsByRollNumberIgnoreCaseAndIdNot(rollNumber, id)) {
            throw new BadRequestException("Roll number already exists");
        }

        student.setName(request.getName().trim());
        student.setRollNumber(rollNumber);
        student.setDepartment(request.getDepartment().trim());
        return toResponse(studentRepository.save(student));
    }

    @Transactional
    public void deleteStudent(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        attendanceRepository.deleteAllByStudentId(id);
        studentRepository.delete(student);
    }

    private StudentResponse toResponse(Student student) {
        return new StudentResponse(
                student.getId(),
                student.getName(),
                student.getRollNumber(),
                student.getDepartment()
        );
    }
}
