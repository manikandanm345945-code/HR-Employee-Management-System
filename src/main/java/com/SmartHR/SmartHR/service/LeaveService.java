package com.SmartHR.SmartHR.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.SmartHR.SmartHR.entity.Leave;
import com.SmartHR.SmartHR.repository.LeaveRepository;

@Service
public class LeaveService {
	private final LeaveRepository repository;
	
	public LeaveService (LeaveRepository repository) {
		this.repository = repository;
	}
	public Leave applyLeave(Leave leave) {
		return repository.save(leave);
	}
	public List<Leave>getAllLeaves(){
		return repository.findAll();
	}
	public Leave getLeaveById(Long id) {
		return repository.findById(id).orElse(null);
	}
	
	public Leave updateLeave(Long id, Leave leave) {
		leave.setId(id);
		return repository.save(leave);
	}
	public void deleteLeave(Long id) {
		repository.deleteById(id);
		
	}
	
	

}
