package edu.neu.csye6200.service;


import edu.neu.csye6200.model.Course;
import edu.neu.csye6200.model.Faculty;
import edu.neu.csye6200.model.Student;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import edu.neu.csye6200.repository.CourseRepository;
import edu.neu.csye6200.repository.FacultyRepository;
import edu.neu.csye6200.repository.StudentRepository;


import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class CourseService {
    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private FacultyRepository facultyRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private StudentService studentService;

    @Autowired
    private FacultyService facultyService;

    // add a course
    public String addCourse(Course course) {
        System.out.println("======================add course============================");
        System.out.println(course);
        // Check if the CRN is already in use
        if (courseRepository.findCourseByCRN(course.getCRN()) != null) {
            return "CRN already in use";
        }
        // add the course to the faculty's assigned courses
        Faculty faculty = facultyService.getFacultyByEmail(course.getInstructor());

        if (faculty != null) {
            faculty.addCourse(course);
            facultyRepository.save(faculty); // Save the updated faculty
        } else {
            return "Instructor not found";
        }
        courseRepository.save(course);
        return "Course added successfully";
    }

    public String batchAddCourses(List<Course> courses) {
        for (Course course : courses) {
            // Check if the CRN is already in use
            if (courseRepository.findCourseByCRN(course.getCRN()) != null) {
                return "CRN already in use";
            }
//            courseRepository.save(course);
        }
        courseRepository.saveAll(courses);
        return "Course added successfully";
    }

    public boolean deleteCourseByCRN(String CRN) {
        Optional<Course> course = Optional.ofNullable(courseRepository.findCourseByCRN(CRN));
        if (course.isPresent()) {
            // remove the course from the faculty's assigned courses
            Faculty faculty = facultyService.getFacultyByEmail(course.get().getInstructor());
            if (faculty != null) {
                faculty.removeCourse(course.get());
                facultyRepository.save(faculty); // Save the updated faculty
            }
            courseRepository.deleteCourseByCRN(CRN);
            return true;
        }
        return false;
    }

    public Course getCourseByCRN(String RCN) {
        return courseRepository.findCourseByCRN(RCN);
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course updateCourse(Course course) {
        // add the course to the faculty's assigned courses
        Faculty faculty = facultyService.getFacultyByEmail(course.getInstructor());

        if (faculty != null) {
            faculty.removeCourse(course);
            faculty.addCourse(course);
            facultyRepository.save(faculty); // Save the updated faculty
        } else {
            return null;
        }

        return courseRepository.save(course);
    }

    public void approveCourse(String CRN, String action) {
        Course course = courseRepository.findCourseByCRN(CRN);
        if (course != null) {
            Faculty faculty = facultyService.getFacultyByEmail(course.getInstructor());
            if (faculty != null) {
                faculty.removeCourse(course);

                course.setStatus(action);
                courseRepository.save(course);

                faculty.addCourse(course);
                facultyRepository.save(faculty); // Save the updated faculty
            }

        } else {
            System.out.println("Course not found");
        }
    }

    public String registerCourse(String CRN, String email) {
        System.out.println("=======register course==========");
        Course course = courseRepository.findCourseByCRN(CRN);
        Student student = studentRepository.findByEmail(email);

        if (course == null || student == null) {
            return "Course or student not found";
        }
        student.setPassword("");

        //For contains() to work correctly, ensure the Student class has proper implementations of equals() and hashCode().
        if (course.getEnrolled().contains(student)) {
            return "You are already enrolled in this course!";
        }


        if (course.getEnrolled().size() >= course.getSeats()) {
            return "Course is full. No seats available!";
        }

        course.getEnrolled().add(student);
        courseRepository.save(course);

        // Both Student and Course have references to each other:
        // * Student has a list of enrolled courses.
        // * Course has a list of enrolled students.
        // When persisting or serializing these objects, the references can loop infinitely:
        // * Student → Course → Student → Course ...
        // so set the course references to null before persisting or serializing them.
        course.setEnrolled(null);
        student.addCourse(course);
        studentRepository.save(student);



        return "Course was registered successfully";
    }

    public String dropCourse(String CRN, String email) {
        Course course = courseRepository.findCourseByCRN(CRN);
        Student student = studentRepository.findByEmail(email);

        if (course == null || student == null) {
            return "Course or student not found";
        }

        if (!course.getEnrolled().contains(student)) {
            return "You are not enrolled in this course!";
        }

        course.removeStudent(student);
        courseRepository.save(course);

        student.removeCourse(course);
        studentRepository.save(student);

        return "Course was dropped successfully";
    }
    public List<Course> getAllCoursesSorted(String sortBy, String order) {
        Sort sort = order.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        return courseRepository.findAll(sort);
    }
}
