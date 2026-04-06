package edu.neu.csye6200.repository;

import edu.neu.csye6200.model.Student;
import edu.neu.csye6200.model.User;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;


import java.util.List;

@Repository
public interface StudentRepository extends MongoRepository<Student, String> {


    Student save(Student student);

    List<Student> findAll();

    Student deleteByStudentId(String studentId);

    Optional<Student> findStudentByStudentId(String studentId);

    Student findByEmail(String email);

}