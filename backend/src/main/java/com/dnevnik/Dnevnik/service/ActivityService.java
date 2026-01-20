package com.dnevnik.Dnevnik.service;

import com.dnevnik.Dnevnik.entity.Activity;
import com.dnevnik.Dnevnik.repository.ActivityRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ActivityService {

    private final ActivityRepository activityRepository;

    public ActivityService(ActivityRepository activityRepository){
        this.activityRepository = activityRepository;
    }

    public List<Activity> getAll(){
        return activityRepository.findAll();
    }

    public Activity create(Activity activity){
        if(activity.getName() == null || activity.getName().trim().isEmpty()){
            throw new IllegalArgumentException("Invalid name.");
        }

        if(activity.getDuration() <= 0){
            throw new IllegalArgumentException("Invalid duration.");
        }

        return activityRepository.save(activity);
    }

    public void delete(Long id) {
        activityRepository.deleteById(id);
    }
}
