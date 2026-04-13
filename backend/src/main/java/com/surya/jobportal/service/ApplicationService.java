package com.surya.jobportal.service;

import com.surya.jobportal.entity.Application;
import com.surya.jobportal.entity.Job;
import com.surya.jobportal.repository.ApplicationRepository;
import com.surya.jobportal.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository repo;

    @Autowired
    private JobRepository jobRepo;

    public Application apply(Long jobId, String email) {
        Job job = jobRepo.findById(jobId).orElse(null);

        if (job == null) {
            throw new RuntimeException("Job not found");
        }
        if (repo.existsByJobIdAndUserEmail(jobId, email)) {
            throw new RuntimeException("Already applied to this job");
        }

        Application app = new Application();
        app.setJob(job);
        app.setUserEmail(email);

        return repo.save(app);
    }

    public List<Application> getAllApplications() {
        return repo.findAll();
    }
}