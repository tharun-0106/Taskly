package com.tharun.taskly.service;

import com.tharun.taskly.models.User;
import com.tharun.taskly.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public void createUser(User user){
        userRepository.save(user);
    }

    public User getUserById(long id){
        return userRepository.findById(id).orElseThrow(()->new RuntimeException("User Not Found"));
    }
}
