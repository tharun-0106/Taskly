package com.tharun.taskly.service;

import com.tharun.taskly.models.Todo;
import com.tharun.taskly.repository.TodoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TodoService {

    private final TodoRepository todoRepository;

    public Todo createTodo(Todo todo){
        return todoRepository.save(todo); //create or update
    }

    public Todo getTodoById(long id){
        return todoRepository.findById(id).orElseThrow(()->new RuntimeException("Todo Not Found"));
    }

    public Page<Todo> getAllTodospage(int page, int size){
        Pageable pageable = PageRequest.of(page, size);
        return todoRepository.findAll(pageable);
    }

    public List<Todo> getTodos(){
        return todoRepository.findAll();
    }

    public Todo updateTodo(Todo todo){
        return todoRepository.save(todo);
    }

    public void deleteTodoById(long id){
        todoRepository.deleteById(id);
    }
}
