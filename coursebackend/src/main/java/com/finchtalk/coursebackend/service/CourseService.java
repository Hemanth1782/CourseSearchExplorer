package com.finchtalk.coursebackend.service;

import com.finchtalk.coursebackend.model.Course;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class CourseService {

    private final List<Course> courses = new ArrayList<>();

    public CourseService() {

        courses.add(new Course(
                "React Fundamentals",
                "Frontend Development",
                "Beginner",
                "4 Weeks",
                "Learn React basics, components, props, and state.",
                "Students and frontend beginners"
        ));

        courses.add(new Course(
                "Java Spring Boot Basics",
                "Backend Development",
                "Intermediate",
                "6 Weeks",
                "Understand REST APIs and backend development using Spring Boot.",
                "Java developers and interns"
        ));

        courses.add(new Course(
                "Python for AI",
                "Artificial Intelligence",
                "Beginner",
                "5 Weeks",
                "Introduction to AI concepts using Python.",
                "AI enthusiasts and students"
        ));

        courses.add(new Course(
                "DevOps with Docker",
                "DevOps",
                "Intermediate",
                "4 Weeks",
                "Learn Docker containers and DevOps basics.",
                "Developers and DevOps learners"
        ));
    }

    public Course searchCourse(String keyword) {

        for (Course course : courses) {

            if (course.getCourseName().toLowerCase()
                    .contains(keyword.toLowerCase())) {

                return course;
            }
        }

        return null;
    }
}