package edu.neu.csye6200.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import edu.neu.csye6200.model.Student;
import edu.neu.csye6200.model.User;
import edu.neu.csye6200.repository.StudentRepository;
import edu.neu.csye6200.repository.UserRepository;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public String addStudent(Student student) {
        // Save student to the "students" collection
        studentRepository.save(student);

        // Save user information to the "users" collection
        User user = new User(
                student.getFirstName(),
                student.getLastName(),
                student.getEmail(),
                student.getPassword(),
                "student" // Assuming this is the type for students
        );
        userRepository.save(user);

        return "Student added successfully";
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public void addStudentsBatch(MultipartFile file) throws Exception {
        List<Student> students = new ArrayList<>();
        List<User> users = new ArrayList<>();
        try (
                BufferedReader reader = new BufferedReader(new InputStreamReader(file.getInputStream(), StandardCharsets.UTF_8));
                CSVParser csvParser = new CSVParser(reader, CSVFormat.DEFAULT.withFirstRecordAsHeader())
        ) {
            for (CSVRecord record : csvParser) {
                Student student = new Student();
                student.setStudentId(record.get("studentId"));
                student.setFirstName(record.get("firstName"));
                student.setLastName(record.get("lastName"));
                student.setEmail(record.get("email"));
                student.setDepartment(record.get("department"));
                student.setDegree(record.get("degree"));
                student.setMajor(record.get("major"));
                student.setMinor(record.get("minor"));
                student.setEnrolledYear(record.get("enrolledYear"));
                student.setEnrolledSemester(record.get("enrolledSemester"));
                student.setStatus(record.get("status"));
                students.add(student);

                User user = new User();
                user.setFirstName(record.get("firstName"));
                user.setLastName(record.get("lastName"));
                user.setEmail(record.get("email"));
                user.setPassword(record.get("password"));
                user.setType("student"); // Assuming this is the type for students
                users.add(user);
            }
            userRepository.saveAll(users);
            studentRepository.saveAll(students);
        } catch (Exception e) {
            throw new Exception("Failed to parse CSV file: " + e.getMessage());
        }
    }

    public Student getStudentByStudentId(String studentId) {
        Optional<Student> student = studentRepository.findStudentByStudentId(studentId);
        return student.orElse(null);
    }

    public Student updateStudentByStudentId(Student updatedStudent) {
        // Validate that the studentId is provided
        if (updatedStudent.getStudentId() == null || updatedStudent.getStudentId().isBlank()) {
            return new Student(); // Return an empty student object if validation fails
        }

        // Fetch the existing student from the repository
        Optional<Student> existingStudent = studentRepository.findStudentByStudentId(updatedStudent.getStudentId());

        if (existingStudent.isPresent()) {
            // Get the existing student object
            Student student = existingStudent.get();

            // Update the attributes
            student.setFirstName(updatedStudent.getFirstName());
            student.setLastName(updatedStudent.getLastName());
            student.setEmail(updatedStudent.getEmail());
            student.setDepartment(updatedStudent.getDepartment());
            student.setDegree(updatedStudent.getDegree());
            student.setMajor(updatedStudent.getMajor());
            student.setMinor(updatedStudent.getMinor());
            student.setEnrolledYear(updatedStudent.getEnrolledYear());
            student.setEnrolledSemester(updatedStudent.getEnrolledSemester());
            student.setStatus(updatedStudent.getStatus());

            // Save and return the updated student object
            return studentRepository.save(student);
        } else {
            // Throw an exception if the student with the given studentId is not found
            throw new RuntimeException("Student not found with studentId: " + updatedStudent.getStudentId());
        }
    }


    public Student deleteStudentByStudentId(String studentId) {
        return studentRepository.deleteByStudentId(studentId);
    }

    public Student getStudentByEmail(String email) {
        return studentRepository.findByEmail(email);
    }
}