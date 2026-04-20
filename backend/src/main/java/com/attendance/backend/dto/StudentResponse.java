package com.attendance.backend.dto;

public class StudentResponse {

    private Long id;
    private String name;
    private String rollNumber;
    private String department;

    public StudentResponse() {
    }

    public StudentResponse(Long id, String name, String rollNumber, String department) {
        this.id = id;
        this.name = name;
        this.rollNumber = rollNumber;
        this.department = department;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getRollNumber() {
        return rollNumber;
    }

    public void setRollNumber(String rollNumber) {
        this.rollNumber = rollNumber;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }
}
