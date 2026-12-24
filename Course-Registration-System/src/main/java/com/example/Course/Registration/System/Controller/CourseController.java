package com.example.Course.Registration.System.Controller;

import com.example.Course.Registration.System.Service.CourseService;
import com.example.Course.Registration.System.model.Course;
import com.example.Course.Registration.System.model.CourseRegistry;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.lang.model.util.Elements;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5500")
public class CourseController {
    @Autowired
    CourseService CourseService;
  @GetMapping("Courses")
    public List<Course> availableCourse(){
        return CourseService.availableCourses();
    }
    @GetMapping("Courses/enrolled")
    public List<CourseRegistry> enrolledStudents(){
      return CourseService.enrolledStudents();
    }
    @PostMapping("/Courses/register")
    public String enrollCourse(@RequestParam("name")String name,
                               @RequestParam("emailId")String emailId,
                               @RequestParam("courseName")String CourseName){
     CourseService.enrollCourse(name,emailId,CourseName);
     return "Congratulation! "+name+" Enrollment Successful for "+CourseName;
    }
}
