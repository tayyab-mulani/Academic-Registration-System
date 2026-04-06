package edu.neu.csye6200.controller;

import edu.neu.csye6200.model.Course;
import edu.neu.csye6200.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.repository.query.Param;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import static edu.neu.csye6200.utils.TimeParser.parseTime;

@RestController
@RequestMapping("/courses")
public class CourseController {

    @Autowired
    private CourseService courseService;

    // add a course
    @PostMapping("/add")
    public ResponseEntity<String> addCourse(@RequestBody Course course) {
        System.out.println("======================add course controller============================");
        System.out.println("Raw request payload: " + course);

        String response = courseService.addCourse(course);
        if (response.equals("CRN already in use")) {
            return ResponseEntity.ok("CRN already in use");
        }
        return ResponseEntity.ok("Course added successfully!");
    }

    @PostMapping("/batchadd")
    public ResponseEntity<String> batchUploadCourses(@RequestParam("file") MultipartFile file) {
        System.out.println("======================add course batch controller============================");
        if (file.isEmpty() || !file.getOriginalFilename().endsWith(".csv")) {
            return ResponseEntity.ok("Invalid file. Please upload a CSV file.");
        }

        try (BufferedReader reader = new BufferedReader(new InputStreamReader(file.getInputStream()))) {
            List<Course> courses = new ArrayList<>();
            String line;

            // Skip the header
            reader.readLine();

            while ((line = reader.readLine()) != null) {
                String[] values = line.split(",");
                Course course = new Course();
                course.setCourseCode(values[0]);
                course.setCourseName(values[1]);
                course.setCRN(values[2]);
                course.setHours(Integer.parseInt(values[3]));
                course.setDescription(values[4]);
                course.setPrerequisites(List.of(values[5].split(";")));
                course.setInstructor(values[6]);
                course.setYear(Integer.parseInt(values[7]));
                course.setSemester(values[8]);
                course.setWeekday(values[9]);
                // Add logic to map timeStart and timeEnd
                // convert string to map
                // e.g., String "10:00 AM" to Map <String, String>  { hour: "08", minute: "00", ampm: "AM" }
                course.setTimeStart(parseTime(values[10]));
                course.setTimeEnd(parseTime(values[11]));
                course.setClassroom(values[12]);
                course.setSeats(Integer.parseInt(values[13]));
                course.setStatus(values[14]);

                System.out.println(course);
                courses.add(course);
            }

            String response = courseService.batchAddCourses(courses);
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.ok("Error processing the file.");
        }
    }

    @GetMapping("/all")
    public List<Course> getAllCourse() {
        System.out.println("======================get all course controller============================");
        return courseService.getAllCourses();
    }

    @GetMapping("/get/{CRN}")
    public Course getCourseByCRN(@PathVariable String CRN) {
        System.out.println("======================get course controller============================");
        return courseService.getCourseByCRN(CRN);
    }

    @DeleteMapping("/delete/{CRN}")
    public ResponseEntity<String> deleteCourse(@PathVariable String CRN) {
        System.out.println("======================delete course controller============================");
        boolean deleted = courseService.deleteCourseByCRN(CRN);
        if (deleted) {
            return ResponseEntity.ok("Course deleted successfully");
        } else {
            return ResponseEntity.ok("Error: Failed to delete course");
        }
    }

    @PutMapping("/update")
    public ResponseEntity<String> updateCourse(@RequestBody Course course) {
        System.out.println("======================update course============================");
        try {
            courseService.updateCourse(course);
            return ResponseEntity.ok("Course updated successfully");
        } catch (Exception e) {
            return ResponseEntity.ok("Error updating course");
        }

    }

    @PutMapping("/approve")
    public ResponseEntity<String> approveCourse(@RequestBody Map<String, Object> request) {
        System.out.println("======================approve course============================");
        String CRN = (String) request.get("CRN");
        String action = (String) request.get("action");
        System.out.println(CRN + " " + action);
        try {
            courseService.approveCourse(CRN, action);
            return ResponseEntity.ok("Course updated successfully");
        } catch (Exception e) {
            return ResponseEntity.ok("Error updating course");
        }

    }

    @PostMapping("/registercourse")
    public ResponseEntity<String> registerCourse(@RequestBody Map<String, Object> request) {
        System.out.println("============register course controller=============");
        String CRN = (String) request.get("CRN");
        String email = (String) request.get("email");
        try {
            String response = courseService.registerCourse(CRN, email);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.ok("Error in registering course:" + e.getMessage());
        }
    }

    @PostMapping("/dropcourse")
    public ResponseEntity<String> dropCourse(@RequestBody Map<String, Object> request) {
        System.out.println("============drop course controller=============");
        String CRN = (String) request.get("CRN");
        String email = (String) request.get("email");
        try {
            String response = courseService.dropCourse(CRN, email);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.ok("Error in registering course:" + e.getMessage());
        }
    }
    @GetMapping
    public ResponseEntity<?> getAllCourses(
            @RequestParam(defaultValue = "CRN") String sortBy,
            @RequestParam(defaultValue = "asc") String order) {
        try {
            List<Course> courses = courseService.getAllCoursesSorted(sortBy, order);
            return ResponseEntity.ok(Map.of("success", true, "courses", courses));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("success", false, "message", "Failed to fetch courses."));
        }
    }



}



