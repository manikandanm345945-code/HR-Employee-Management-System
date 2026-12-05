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

import com.SmartHR.SmartHR.entity.Employees;
import com.SmartHR.SmartHR.service.EmployeeService;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins ="*")
public class EmployeeController {

	private final EmployeeService service;
	
	public EmployeeController (EmployeeService service) {
		this.service = service;
	}
	
	@PostMapping
	public Employees create(@RequestBody Employees employees) {
		return service.save(employees);
	}
	
	@GetMapping
	public List<Employees> getAll(){
		return service.getAll();
	}
	
	@GetMapping("/{id}")
	public Employees getById(@PathVariable Long id) {
		return service.getById(id);
	}
	
	@PutMapping("/{id}")
	public Employees update(@PathVariable Long id, @RequestBody Employees employees) {
		employees.setId(id);
		return service.save(employees);
	}
	
	@DeleteMapping("/{id}")
	public String delete(@PathVariable Long id) {
		service.delete(id);
		return "Emplouyee deleted successfully";
	}
	
	
	
}
