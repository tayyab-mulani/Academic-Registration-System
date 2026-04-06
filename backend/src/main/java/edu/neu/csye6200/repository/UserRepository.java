package edu.neu.csye6200.repository;

import edu.neu.csye6200.model.User;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UserRepository extends MongoRepository<User, String> {

    User findByEmail(String email);

    User save(User user);

    boolean existsByEmail(String email);

    List<User> findAll();

    void deleteByEmail(String email);



}