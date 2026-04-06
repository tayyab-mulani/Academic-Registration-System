package edu.neu.csye6200.model;

import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Document(collection = "students")
public class Student extends User {
    private String studentId;
    private String department;
    private String degree;
    private String major;
    private String minor;
    private String gpa;

    private String enrolledYear;
    private String enrolledSemester;
    private String status;
    private String graduationDate;

    private List<Course> enrolled;
    private List<Course> waitlist;
    private List<Course> completed;

    public Student() {}

    public Student( String firstName, String lastName, String email, String password) {
        super(firstName, lastName, email, password, "student");
    }

    public Student(String firstName, String lastName, String email, String password,
                   String studentId, String department, String degree, String major, String minor, String gpa, String enrolledYear, String enrolledSemester, String status, String graduationDate) {
        super(firstName, lastName, email, password, "student");
        this.studentId = studentId;
        this.department = department;
        this.degree = degree;
        this.major = major;
        this.minor = minor;
        this.gpa = gpa;
        this.enrolledYear = enrolledYear;
        this.enrolledSemester = enrolledSemester;
        this.status = status;
        this.graduationDate = graduationDate;
    }

    public String getStudentId() {
        return studentId;
    }

    public void setStudentId(String studentId) {
        this.studentId = studentId;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getDegree() {
        return degree;
    }

    public void setDegree(String degree) {
        this.degree = degree;
    }

    public String getMajor() {
        return major;
    }

    public void setMajor(String major) {
        this.major = major;
    }

    public String getMinor() {
        return minor;
    }

    public void setMinor(String minor) {
        this.minor = minor;
    }

    public String getGpa() {
        return gpa;
    }

    public void setGpa(String gpa) {
        this.gpa = gpa;
    }

    public String getEnrolledYear() {
        return enrolledYear;
    }

    public void setEnrolledYear(String enrolledYear) {
        this.enrolledYear = enrolledYear;
    }

    public String getEnrolledSemester() {
        return enrolledSemester;
    }

    public void setEnrolledSemester(String enrolledSemester) {
        this.enrolledSemester = enrolledSemester;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getGraduationDate() {
        return graduationDate;
    }

    public void setGraduationDate(String graduationDate) {
        this.graduationDate = graduationDate;
    }

    public List<Course> getEnrolled() {
        if (enrolled == null) {
            enrolled = new ArrayList<>();
        }
        return enrolled;
    }

    public void setEnrolled(List<Course> enrolled) {
        this.enrolled = enrolled;
    }

    public List<Course> getWaitlist() {
        return waitlist;
    }

    public void setWaitlist(List<Course> waitlist) {
        if (waitlist == null) {
            waitlist = new ArrayList<>();
        }
        this.waitlist = waitlist;
    }

    public List<Course> getCompleted() {
        return completed;
    }

    public void setCompleted(List<Course> completed) {
        if (completed == null) {
            completed = new ArrayList<>();
        }
        this.completed = completed;
    }

    public String toString() {
        return "Student{" +
                "firstName='" + this.getFirstName() + '\'' +
                ", lastName='" + this.getLastName() + '\'' +
                ", email='" + this.getEmail() + '\'' +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Student student = (Student) o;
        return Objects.equals(studentId, student.studentId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(studentId);
    }

    @Override
    public void addCourse(Course course) {
        if (this.enrolled == null) {
            this.enrolled = new ArrayList<>();
        }
        this.enrolled.add(course);

    }

    @Override
    public void removeCourse(Course course) {
        if (this.enrolled == null) {
            this.enrolled = new ArrayList<>();
        }else{
            this.enrolled.removeIf(c -> c.getCRN().equals(course.getCRN()));
        }
    }

    @Override
    public List<Course> browseAllCourses() {
        return  this.getEnrolled();
    }

}
