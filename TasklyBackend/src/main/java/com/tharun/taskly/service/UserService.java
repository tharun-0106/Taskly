package com.tharun.taskly.service;

import com.tharun.taskly.models.User;
import com.tharun.taskly.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    //Autowire
    @Autowired
    private UserRepository userRepository;

    public User createUser(User user){
        return userRepository.save(user); //create or update
    }

    public User getUserById(long id){
        return userRepository.findById(id).orElseThrow(()->new RuntimeException("User Not Found"));
    }
}
