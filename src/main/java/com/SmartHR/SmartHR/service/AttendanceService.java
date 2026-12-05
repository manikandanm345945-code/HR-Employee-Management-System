package com.SmartHR.SmartHR.service;

import java.util.List;

import org.springframework.stereotype.Repository;
import org.springframework.stereotype.Service;

import com.SmartHR.SmartHR.entity.Attendance;
import com.SmartHR.SmartHR.repository.AttendanceRepository;

@Service
public class AttendanceService {
	
	private final AttendanceRepository repository;
	
	public AttendanceService(AttendanceRepository repository) {
		this.repository = repository;
	}
	public Attendance saveAttendance(Attendance attendance) {
		return repository.save(attendance);
	}
	
	public List<Attendance>getAllAttendances(){
		return repository.findAll();
	}
	public Attendance getAllAttendanceById(Long id) {
		return repository.findById(id).orElse(null);
	}
	public Attendance updateAttendance(Long id, Attendance attendance) {
		attendance.setId(id);
		return repository.save(attendance);
	}
	
	public void deleteAttendance(Long id) {
		repository.deleteById(id);
	}

}
