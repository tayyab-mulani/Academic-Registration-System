package edu.neu.csye6200.service;

import edu.neu.csye6200.model.Course;
import edu.neu.csye6200.model.Faculty;
import edu.neu.csye6200.model.User;
import edu.neu.csye6200.repository.FacultyRepository;
import edu.neu.csye6200.repository.UserRepository;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class FacultyService {

    @Autowired
    private FacultyRepository facultyRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public String addFaculty(Faculty faculty) {
        // Save faculty to the "faculties" collection
        facultyRepository.save(faculty);

        // Save user information to the "users" collection
        User user = new User(
                faculty.getFirstName(),
                faculty.getLastName(),
                faculty.getEmail(),
                faculty.getPassword(),
                "faculty" // Assuming this is the type for students
        );
        userRepository.save(user);

        return "Faculty added successfully";
    }

    public Faculty getFacultyByEmployeeId(String employeeId) {
        Optional<Faculty> faculty = facultyRepository.findFacultyByEmployeeId(employeeId);
        return faculty.orElse(null);
    }

    public Faculty getFacultyByEmail(String email) {
        Optional<Faculty> faculty = facultyRepository.findFacultyByEmail(email);
        return faculty.orElse(null);
    }

    public List<Faculty> getAllFaculties() {
        return facultyRepository.findAll();
    }

//    public void addFacultyBatch(MultipartFile file) throws Exception {
//        List<Faculty> faculties = new ArrayList<>();
//        List<User> users = new ArrayList<>();
//        try (
//                BufferedReader reader = new BufferedReader(new InputStreamReader(file.getInputStream(), StandardCharsets.UTF_8));
//                CSVParser csvParser = new CSVParser(reader, CSVFormat.DEFAULT.withFirstRecordAsHeader())
//        ) {
//            for (CSVRecord record : csvParser) {
//                Faculty faculty = new Faculty();
//                faculty.setFirstName(record.get("First Name"));
//                faculty.setLastName(record.get("Last Name"));
//                faculty.setEmail(record.get("Email"));
//                faculty.setPassword(record.get("Password"));
//                faculty.setEmployeeId(record.get("Employee ID"));
//                faculty.setTitle(record.get("Title"));
//                faculty.setDepartment(record.get("Department"));
//                faculty.setOffice(record.get("Office"));
//                faculty.setHireDate(record.get("Hire Date"));
//                faculties.add(faculty);
//
//                User user = new User();
//                user.setFirstName(record.get("First Name"));
//                user.setLastName(record.get("Last Name"));
//                user.setEmail(record.get("Email"));
//                user.setPassword(record.get("Password"));
//                user.setType("faculty");
//                users.add(user);
//            }
//            userRepository.saveAll(users);
//            facultyRepository.saveAll(faculties);
//        } catch (Exception e) {
//            throw new Exception("Failed to parse CSV file: " + e.getMessage());
//        }
//    }

    public void addFacultyBatch(MultipartFile file) throws Exception {
        List<Faculty> faculties = new ArrayList<>();
        List<User> users = new ArrayList<>();
        List<String> duplicateEntries = new ArrayList<>(); // To log duplicates
        try (
                BufferedReader reader = new BufferedReader(new InputStreamReader(file.getInputStream(), StandardCharsets.UTF_8));
                CSVParser csvParser = new CSVParser(reader, CSVFormat.DEFAULT.withFirstRecordAsHeader())
        ) {
            for (CSVRecord record : csvParser) {
                String email = record.get("Email");
                Optional<Faculty> existingFaculty = facultyRepository.findByEmail(email);
                if (!existingFaculty.isPresent()) { // Check if the faculty does not already exist
                    Faculty faculty = new Faculty();
                    faculty.setFirstName(record.get("First Name"));
                    faculty.setLastName(record.get("Last Name"));
                    faculty.setEmail(email);
                    faculty.setPassword(record.get("Password")); // Hash this password if not already hashed
                    faculty.setEmployeeId(record.get("Employee ID"));
                    faculty.setTitle(record.get("Title"));
                    faculty.setDepartment(record.get("Department"));
                    faculty.setOffice(record.get("Office"));
                    faculty.setHireDate(record.get("Hire Date"));
                    faculties.add(faculty);

                    User user = new User();
                    user.setFirstName(record.get("First Name"));
                    user.setLastName(record.get("Last Name"));
                    user.setEmail(email);
                    user.setPassword(record.get("Password")); // Hash this password if not already hashed
                    user.setType("faculty");
                    users.add(user);
                } else {
                    duplicateEntries.add(email); // Log the duplicate email
                }
            }
            userRepository.saveAll(users);
            facultyRepository.saveAll(faculties);
        } catch (Exception e) {
            throw new Exception("Failed to parse CSV file: " + e.getMessage());
        }

        // Optionally, log the duplicates
        if (!duplicateEntries.isEmpty()) {
            logDuplicates(duplicateEntries);
        }
    }

    private void logDuplicates(List<String> duplicates) {
        // Log the duplicates as needed, e.g., to a file or console
        System.out.println("Duplicate entries skipped: " + duplicates);
    }


    public Faculty deleteFacultyByEmployeeId(String employeeId) {
        Optional<Faculty> faculty = facultyRepository.findFacultyByEmployeeId(employeeId);
        if (faculty.isPresent()) {
            facultyRepository.delete(faculty.get());
            return faculty.get();
        } else {
            return null;
        }
    }


    public Faculty updateFacultyByEmployeeId(Faculty updatedFaculty) {
        if(updatedFaculty.getEmployeeId() == null || updatedFaculty.getEmployeeId().isBlank()){
            return new Faculty();
        }

        Optional<Faculty> existingFaculty = facultyRepository.findFacultyByEmployeeId(updatedFaculty.getEmployeeId());

        if (existingFaculty.isPresent()) {
            Faculty faculty = existingFaculty.get();
            faculty.setFirstName(updatedFaculty.getFirstName());
            faculty.setLastName(updatedFaculty.getLastName());
            faculty.setEmail(updatedFaculty.getEmail());
            faculty.setDepartment(updatedFaculty.getDepartment());
            faculty.setTitle(updatedFaculty.getTitle());
            faculty.setHireDate(updatedFaculty.getHireDate());
            return facultyRepository.save(faculty); // Save updated faculty
        } else {
            throw new RuntimeException("Faculty not found with employeeId: " + updatedFaculty.getEmployeeId());
        }
    }
}
