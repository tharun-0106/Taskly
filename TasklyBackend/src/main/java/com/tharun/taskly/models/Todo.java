package com.tharun.taskly.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.validation.constraints.*;
import lombok.Data;

@Entity
@Data
public class Todo {
        @Id
        @GeneratedValue
        Long id;
        @NotNull
        @NotBlank
        String title;
        Boolean isCompleted;
}
