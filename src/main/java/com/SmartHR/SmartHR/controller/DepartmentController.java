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

import com.SmartHR.SmartHR.entity.Department;
import com.SmartHR.SmartHR.service.DepartmentService;

@RestController
@RequestMapping("/api/departments")
@CrossOrigin(origins = "*")
public class DepartmentController {
	
	private final DepartmentService service;
	
	public DepartmentController(DepartmentService service) {
		this.service=service;
	}
	
	@PostMapping
	public Department create(@RequestBody Department departmen) {
		return service.saveDepartment(departmen);
	}
	
	@GetMapping
	public List<Department>getAll(){
		return service.getAllDepartments();
	}
	@GetMapping("/{id}")
	public Department getById(@PathVariable Long Id) {
		return service.getDepartmentById(Id);
	}
	@PutMapping("/{id}")
	public Department update(@PathVariable Long id, @RequestBody Department department) {
		return service.updaDepartment(id, department);
	}
	@DeleteMapping("/{id}")
	public String delete(@PathVariable Long id) {
		service.deleteDepartment(id);
		return "Department deleted successfully";
	}
	
	

}
