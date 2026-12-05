package com.SmartHR.SmartHR.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.SmartHR.SmartHR.entity.Leave;
import com.SmartHR.SmartHR.service.LeaveService;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "*")
public class LeaveController {
	
	private final LeaveService service;
	
	public LeaveController(LeaveService service) {
		this.service=service;
	}
	@PostMapping
	public Leave applyLeave(@RequestBody Leave leave) {
		return service.applyLeave(leave);
	}
	@GetMapping
	public List<Leave>getAllLeaves(){
		return service.getAllLeaves();
	}
	@GetMapping("/{id}")
	public Leave getLeaveById(@PathVariable Long id) {
		return service.getLeaveById(id);
	}
	@PutMapping("/{id}")
	public Leave updateLeave(@PathVariable Long id,@RequestBody Leave leave) {
		return service.updateLeave(id, leave);
	}
	
	@DeleteMapping("/{id}")
	public String deleteLeave(@PathVariable Long id) {
		service.deleteLeave(id);
		return "Leave deleted successfully";
	}

}
