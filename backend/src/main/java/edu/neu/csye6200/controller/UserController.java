package edu.neu.csye6200.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import edu.neu.csye6200.model.Course;
import edu.neu.csye6200.model.Faculty;
import edu.neu.csye6200.model.Student;
import edu.neu.csye6200.model.User;
import edu.neu.csye6200.service.CourseService;
import edu.neu.csye6200.service.FacultyService;
import edu.neu.csye6200.service.StudentService;
import edu.neu.csye6200.service.UserService;

@RestController
@RequestMapping("/users")
public class UserController {
    @Autowired
    private UserService userService;

    @Autowired
    private StudentService studentService;

    @Autowired
    private FacultyService facultyService;

    @Autowired
    private CourseService courseService;

    @PostMapping("/login")
    public User login(@RequestBody User user) {
        System.out.println("======================login============================");
        User logginedUser = userService.authenticate(user.getEmail(), user.getPassword());

        if (logginedUser == null) {
            return null;
        }
        logginedUser.setPassword("");
        return logginedUser;
    }

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        System.out.println("======================register============================");
        return userService.registerUser(user);
    }

    @GetMapping("/all")
    public List<User> getAllUsers() {
        System.out.println("======================getAllUsers============================");
        return userService.getAllUsers();
    }

    @PostMapping("/addstudent")
    public String addStudent(@RequestBody Student student) {
        System.out.println("======================addStudent============================");
        System.out.println("Raw request payload: " + student);
        return studentService.addStudent(student);
    }

    @PostMapping("/addfaculty")
    public String addFaculty(@RequestBody Faculty faculty) {
        System.out.println("======================addFaculty============================");
        System.out.println("Raw request payload: " + faculty);
        return facultyService.addFaculty(faculty);
    }

    // ADDED CODE HERE
    @PostMapping("/update-password")
    public ResponseEntity<String> updatePassword(@RequestBody Map<String, String> request) {
        try {
            String email = request.get("email");
            String oldPassword = request.get("oldPassword");
            String newPassword = request.get("newPassword");
            userService.updatePassword(email, oldPassword, newPassword);
            return ResponseEntity.ok("Password has been updated successfully.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }

    @PostMapping("/addstudentbatch")
    public ResponseEntity<String> importStudents(@RequestParam("file") MultipartFile file) {
        try {
            studentService.addStudentsBatch(file);
            return ResponseEntity.ok("Students imported successfully.");
        } catch (Exception e) {
            return ResponseEntity.ok("Error: " + e.getMessage());
        }
    }

    @PostMapping("/addfacultybatch")
    public ResponseEntity<String> importFaculties(@RequestParam("file") MultipartFile file) {
        try {
            facultyService.addFacultyBatch(file);
            return ResponseEntity.ok("Faculties imported successfully.");
        } catch (Exception e) {
            return ResponseEntity.ok("Error: " + e.getMessage());
        }
    }

    @GetMapping("/allstudents")
    public List<Student> getAllStudents() {
        System.out.println("======================getAllStudents============================");
        return studentService.getAllStudents();
    }

    @GetMapping("/allfaculties")
    public List<Faculty> getAllFaculties() {
        System.out.println("======================allfaculties============================");
        return facultyService.getAllFaculties();
    }

    @GetMapping("/getfaculty")
    public Faculty getFaculy(@RequestParam String email) {
        System.out.println("======================getfaculty============================");
        return facultyService.getFacultyByEmail(email);
    }

    @GetMapping("/getfacultybyemployeeId")
    public Faculty getFacultyByEmployeeId(@RequestParam String employeeId) {
        System.out.println("======================getfacultybyemployeeId============================");
        return facultyService.getFacultyByEmployeeId(employeeId);
    }

    @PutMapping("/updatefacultybyemployeeId")
    public ResponseEntity<Faculty> updateFacultyByEmployeeId(@RequestBody Faculty updatedFaculty) {
        Faculty faculty = facultyService.updateFacultyByEmployeeId(updatedFaculty);
        return ResponseEntity.ok(faculty);
    }

    @GetMapping("/getstudentbystudentId")
    public Student getStudentByStudentId(@RequestParam String studentId) {
        System.out.println("======================getstudentbystudentId============================");
        return studentService.getStudentByStudentId(studentId);
    }

    @PutMapping("/updatestudentbystudentId")
    public ResponseEntity<Student> updateStudentByStudentId(@RequestBody Student updatedStudent) {
        Student student = studentService.updateStudentByStudentId(updatedStudent);
        return ResponseEntity.ok(student);
    }

    @GetMapping("/getstudent")
    public Student getStudent(@RequestParam String email) {
        System.out.println("======================getstudent============================");
        return studentService.getStudentByEmail(email);
    }

    @DeleteMapping("/deletestudent/{studentId}")
    public ResponseEntity<String> deleteStudent(@PathVariable String studentId) {
        System.out.println("======================deleteStudent============================");
        Student deletedStudent = studentService.deleteStudentByStudentId(studentId);
        User deletedUser = userService.deleteUser(deletedStudent.getEmail());

        if (deletedUser != null) {
            return ResponseEntity.ok("Student deleted successfully");
        } else {
            return ResponseEntity.ok("Error: Failed to delete student");
        }
    }

    @DeleteMapping("/deletefaculty/{employeeId}")
    public ResponseEntity<String> deleteFaculty(@PathVariable String employeeId) {
        System.out.println("======================deleteFaculty============================");
        Faculty deletedFaculty = facultyService.deleteFacultyByEmployeeId(employeeId);
        User deletedUser = userService.deleteUser(deletedFaculty.getEmail());

        if (deletedUser != null) {
            //delete the courses of the faculty
            List<Course> courses = deletedUser.browseAllCourses();
            for (Course course : courses) {
                courseService.deleteCourseByCRN(course.getCRN());
            }

            return ResponseEntity.ok("Faculty deleted successfully");
        } else {
            return ResponseEntity.ok("Error: Failed to delete faculty");
        }
    }

}
