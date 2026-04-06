package edu.neu.csye6200.service;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import edu.neu.csye6200.model.User;
import edu.neu.csye6200.repository.UserRepository;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    public User authenticate(String email, String password) {
        System.out.println("======================login::authenticate============================");
        User user = userRepository.findByEmail(email);
        if (user != null && user.getPassword().equals(password)) {
            return user;
        }
        return null;
    }

    public User registerUser(User user) {
        // Check if the email already exists
        if (userRepository.findByEmail(user.getEmail()) != null) {
            User foundUser = userRepository.findByEmail(user.getEmail());
            foundUser.setPassword("");
            foundUser.setEmail("Email already exists");
            return foundUser;
        }

        return userRepository.save(user);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User deleteUser(String email) {
        User user = userRepository.findByEmail(email);
        if (user != null) {
            userRepository.delete(user);
            return user;
        }
        return null;
    }

    // ADDED CODE HERE
    public boolean updatePassword(String email, String oldPassword, String newPassword) throws Exception {
        User user = userRepository.findByEmail(email);
        if (user == null) {
            throw new Exception("User not found");
        }

        // Verify the old password
        if (!user.getPassword().equals(oldPassword)) {
            throw new Exception("Old password is incorrect");
        }

        // Update to the new password (consider hashing the password)
        user.setPassword(newPassword);
        userRepository.save(user);
        return true;
    }
}
