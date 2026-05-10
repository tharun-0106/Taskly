package com.tharun.taskly.repository;

import com.tharun.taskly.models.Todo;
import org.springframework.data.jpa.repository.JpaRepository;

//CRUD - Create Read Update Delete
public interface TodoRepository extends JpaRepository<Todo, Long> {

}
