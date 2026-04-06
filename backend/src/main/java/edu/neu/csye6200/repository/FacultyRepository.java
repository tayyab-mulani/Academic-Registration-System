package edu.neu.csye6200.repository;

import edu.neu.csye6200.model.Faculty;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface FacultyRepository extends MongoRepository<Faculty, String> {

    Faculty save(Faculty faculty);

    List<Faculty> findAll();

    Optional<Faculty> findByEmail(String email);

    Optional<Faculty> findFacultyByEmployeeId(String employeeId);

    Optional<Faculty> findFacultyByEmail(String email);

    void deleteFacultyByEmployeeId(String employeeId);
}