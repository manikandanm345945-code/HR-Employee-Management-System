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

import com.SmartHR.SmartHR.entity.Attendance;
import com.SmartHR.SmartHR.service.AttendanceService;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*")
public class AttendanceController {
	
	private final AttendanceService service;
	
	public AttendanceController(AttendanceService service) {
		this.service = service;
	}
	
	@PostMapping
	public Attendance create(@RequestBody Attendance attendance) {
		return service.saveAttendance(attendance);
		
	}
	@GetMapping
	public List<Attendance>getAll(){
		return service.getAllAttendances();
	}
	@GetMapping("/{id}")
	public Attendance getById(@PathVariable Long id) {
		return service.getAllAttendanceById(id);
	}
	@PutMapping("/{id}")
	public Attendance update(@PathVariable Long id,@RequestBody Attendance attendance) {
		return service.updateAttendance(id, attendance);
	}
	@DeleteMapping("/{id}")
	public String delete(@PathVariable Long id) {
		service.deleteAttendance(id);
		return "Attendance deleted successfully";
	}
	

}
