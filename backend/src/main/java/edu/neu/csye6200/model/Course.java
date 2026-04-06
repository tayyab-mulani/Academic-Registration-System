package edu.neu.csye6200.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Document(collection = "courses") // Maps to the 'users' collection
public class Course {
    @Id
    private String id;
    private String courseCode;
    private String courseName;

    @JsonProperty("CRN")
    private String CRN;

    private int hours;
    private String description;
    private List<String> prerequisites;
    private String instructor;
    private int year;
    private String semester;
    private String weekday;
    private Map<String, String> timeStart;
    private Map<String, String> timeEnd;
    private String classroom;
    private int seats;
    private String status;
    private List<Student> enrolled;
    private List<Student> waitlist;


    public Course() {}

    public Course(String courseCode, String courseName, String CRN,int hours, String description, List<String> prerequisites,
            String instructor, int year, String semester, String weekday, Map<String, String> timeStart,
            Map<String, String> timeEnd, String classroom, int seats,String status, List<Student> enrolled, List<Student> waitlist) {
            this.courseCode = courseCode;
            this.courseName = courseName;
            this.CRN = CRN;
            this.hours = hours;
            this.description = description;
            this.prerequisites = prerequisites;
            this.instructor = instructor;
            this.year = year;
            this.semester = semester;
            this.weekday = weekday;
            this.timeStart = timeStart;
            this.timeEnd = timeEnd;
            this.classroom = classroom;
            this.seats = seats;
            this.enrolled = enrolled;
            this.waitlist = waitlist;
            this.status = status;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getCourseCode() {
        return courseCode;
    }

    public void setCourseCode(String courseCode) {
        this.courseCode = courseCode;
    }

    public String getCourseName() {
        return courseName;
    }

    public void setCourseName(String courseName) {
        this.courseName = courseName;
    }

    public String getCRN() {
        return CRN;
    }

    public void setCRN(String CRN) {
        this.CRN = CRN;
    }

    public int getHours() {
        return hours;
    }

    public void setHours(int hours) {
        this.hours = hours;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<String> getPrerequisites() {
        return prerequisites;
    }

    public void setPrerequisites(List<String> prerequisites) {
        this.prerequisites = prerequisites;
    }

    public String getInstructor() {
        return instructor;
    }

    public void setInstructor(String instructor) {
        this.instructor = instructor;
    }

    public int getYear() {
        return year;
    }

    public void setYear(int year) {
        this.year = year;
    }

    public String getSemester() {
        return semester;
    }

    public void setSemester(String semester) {
        this.semester = semester;
    }

    public String getWeekday() {
        return weekday;
    }

    public void setWeekday(String weekday) {
        this.weekday = weekday;
    }

    public Map<String, String> getTimeStart() {
        return timeStart;
    }

    public void setTimeStart(Map<String, String> timeStart) {
        this.timeStart = timeStart;
    }

    public Map<String, String> getTimeEnd() {
        return timeEnd;
    }

    public void setTimeEnd(Map<String, String> timeEnd) {
        this.timeEnd = timeEnd;
    }

    public String getClassroom() {
        return classroom;
    }

    public void setClassroom(String classroom) {
        this.classroom = classroom;
    }

    public int getSeats() {
        return seats;
    }

    public void setSeats(int seats) {
        this.seats = seats;
    }

    public List<Student> getEnrolled() {
        if (enrolled == null) {
            enrolled = new ArrayList<>();
        }
        return enrolled;
    }

    public void setEnrolled(List<Student> enrolled) {
        this.enrolled = enrolled;
    }

    public List<Student> getWaitlist() {
        return waitlist;
    }

    public void setWaitlist(List<Student> waitlist) {
        this.waitlist = waitlist;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    @Override
    public String toString() {
        return "Course{" +
                "courseCode='" + courseCode + '\'' +
                ", courseName='" + courseName + '\'' +
                ", CRN='" + CRN + '\'' +
                ", hours=" + hours +
                ", description='" + description + '\'' +
                ", prerequisites=" + prerequisites +
                ", instructor='" + instructor + '\'' +
                ", year=" + year +
                ", semester='" + semester + '\'' +
                ", weekday='" + weekday + '\'' +
                ", timeStart=" + timeStart +
                ", timeEnd=" + timeEnd +
                ", classroom='" + classroom + '\'' +
                ", seats=" + seats +
                ", status='" + status + '\'' +
                ", enrolled=" + enrolled +
                ", waitlist=" + waitlist +
                '}';
    }

    public void addStudent(Student student) {
        if (this.enrolled == null) {
            this.enrolled = new ArrayList<>();
        }
        this.enrolled.add(student);
    }

    public void removeStudent(Student student) {
        if (this.enrolled == null) {
            this.enrolled = new ArrayList<>();
        }
        this.enrolled.removeIf(s -> s.getStudentId().equals(student.getStudentId()));
    }

}

