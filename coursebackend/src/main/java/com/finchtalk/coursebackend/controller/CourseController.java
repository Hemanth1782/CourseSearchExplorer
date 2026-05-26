package com.finchtalk.coursebackend.controller;

import com.finchtalk.coursebackend.model.Course;
import com.finchtalk.coursebackend.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = "http://localhost:3000")
public class CourseController {

    @Autowired
    private CourseService courseService;

    @GetMapping("/search")
    public Course searchCourse(@RequestParam String keyword) {

        return courseService.searchCourse(keyword);
    }
}