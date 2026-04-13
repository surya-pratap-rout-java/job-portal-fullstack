package com.surya.jobportal.controller;

import com.surya.jobportal.entity.Application;
import com.surya.jobportal.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/applications")
public class ApplicationController {

    @Autowired
    private ApplicationService service;


    @PostMapping("/{jobId}")
    public Application apply(@PathVariable Long jobId,
                             @RequestParam String email) {
        return service.apply(jobId, email);
    }

    @GetMapping
    public List<Application> getAll() {
        return service.getAllApplications();
    }
}