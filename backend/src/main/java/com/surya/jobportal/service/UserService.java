package com.surya.jobportal.service;
import com.surya.jobportal.config.JwtUtil;
import com.surya.jobportal.entity.User;
import com.surya.jobportal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    @Autowired
    private JwtUtil jwtUtil;
    @Autowired
    private BCryptPasswordEncoder passwordEncoder;
    @Autowired
    private UserRepository repo;
    public User register(User user){
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return repo.save(user);
    }
    public List<User> getAllUsers() {
        return repo.findAll();
    }
    public User getUserById(Long id) {
        return repo.findById(id).orElse(null);
    }
    public User getUserByEmail(String email) {
        return repo.findByEmail(email);
    }
    public User updateUser(Long id, User updatedUser) {
        User user = repo.findById(id).orElse(null);

        if (user != null) {
            user.setName(updatedUser.getName());
            user.setEmail(updatedUser.getEmail());
            user.setPassword(updatedUser.getPassword());
            user.setRole(updatedUser.getRole());

            user.setPassword(passwordEncoder.encode(user.getPassword()));
            return repo.save(user);
        }
        return null;
    }
    public void deleteUser(Long id) {
        repo.deleteById(id);
    }
    public String login(String email, String password) {
        User user = repo.findByEmail(email);

        if (user == null) {
            throw new RuntimeException("User not found");
        }

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }


        return jwtUtil.generateToken(user.getEmail());
    }
}
