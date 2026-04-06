package edu.neu.csye6200.model;

import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Document(collection = "faculties")
public class Faculty extends User {
    private String employeeId;
    private String title;
    private String department;
    private String office;

    private String hireDate;

    private List<Course> assignedCourses;

    public Faculty(String firstName, String lastName, String email, String password,  String employeeId, String title, String department, String office) {
        super(firstName, lastName, email, password, "faculty");
        this.employeeId = employeeId;
        this.title = title;
        this.department = department;
        this.office = office;
    }

    public Faculty( String firstName, String lastName, String email, String password) {
        super(firstName, lastName, email, password, "faculty");
    }

    public Faculty() {}

    public String toString() {
        return "Faculty{" +
                ", firstName='" + this.getFirstName() + '\'' +
                ", lastName='" + this.getLastName() + '\'' +
                ", email='" + this.getEmail() + '\'' +
                '}';
    }

    public String getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(String employeeId) {
        this.employeeId = employeeId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getOffice() {
        return office;
    }

    public void setOffice(String office) {
        this.office = office;
    }

    public String getHireDate() {
        return hireDate;
    }

    public void setHireDate(String hireDate) {
        this.hireDate = hireDate;
    }

    public List<Course> getAssignedCourses() {
        return assignedCourses;
    }

    public void setAssignedCourses(List<Course> assignedCourses) {
        this.assignedCourses = assignedCourses;
    }

    @Override
    public void addCourse(Course course) {
        if (this.assignedCourses == null) {
            this.assignedCourses = new ArrayList<>();
        }
        this.assignedCourses.add(course);

    }

    @Override
    public void removeCourse(Course course) {
        if (this.assignedCourses == null) {
            this.assignedCourses = new ArrayList<>();
        }else{
            this.assignedCourses.removeIf(c -> c.getCRN().equals(course.getCRN()));
        }
    }


    @Override
    public List<Course> browseAllCourses() {
        List<Course> courses = null;
        for (Course course : assignedCourses) {
            courses.add(course);
        }
        return courses;
    }

}
