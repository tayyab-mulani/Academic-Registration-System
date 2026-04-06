package edu.neu.csye6200.repository;

import org.springframework.data.domain.Sort;
import edu.neu.csye6200.model.Course;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CourseRepository extends MongoRepository<Course, String> {
    // add a course
    Course save(Course course);

    Course findCourseByCRN(String CRN);

    void deleteCourseByCRN(String CRN);

    List<Course> findAll(Sort sort);
}

