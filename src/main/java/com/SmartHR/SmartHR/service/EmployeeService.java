package com.SmartHR.SmartHR.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.SmartHR.SmartHR.entity.Employees;
import com.SmartHR.SmartHR.repository.EmployeeRepository;

@Service
public class EmployeeService {
	
	private final EmployeeRepository repository;
	
	public EmployeeService(EmployeeRepository repository) {
		this.repository=repository;
	}
	public Employees save (Employees employee) {
		return repository.save(employee);
	}
	
	public List<Employees> getAll(){
		return repository.findAll();
	}
	
	public Employees getById(Long id) {
		return repository.findById(id).orElse(null);
	}
	public void delete(Long id) {
		repository.deleteById(id);
	}
	

}
