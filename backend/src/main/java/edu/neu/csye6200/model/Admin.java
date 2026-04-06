package edu.neu.csye6200.model;

import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;


@Document(collection = "users")
public class Admin extends User {

    public Admin(String firstName, String lastName, String email, String password, String type) {
        super(firstName, lastName, email, password, type);
    }

    public Admin() {}

    public String toString() {
        return "Admin{" +
                ", firstName='" + this.getFirstName() + '\'' +
                ", lastName='" + this.getLastName() + '\'' +
                ", email='" + this.getEmail() + '\'' +
                ", type='" + this.getType() + '\'' +
                '}';
    }





    @Override
    public List<Course> browseAllCourses() {
        return List.of();
    }
}
