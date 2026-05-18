package com.innowise.ngboot;

import java.util.List;

import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class UserController {

    // standard constructors

    private final UserRepository userRepository;

    @GetMapping("/api/users")
    public List<User> getUsers() {
        return (List<User>) userRepository.findAll();
    }

    @PostMapping("/api/users")
    void addUser(@RequestBody User user) {
        userRepository.save(user);
    }

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
}
