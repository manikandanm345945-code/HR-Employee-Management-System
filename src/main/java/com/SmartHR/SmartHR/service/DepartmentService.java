package com.SmartHR.SmartHR.service;

import java.util.List;

import org.aspectj.apache.bcel.classfile.Deprecated;
import org.springframework.stereotype.Service;

import com.SmartHR.SmartHR.entity.Department;
import com.SmartHR.SmartHR.repository.DepartmentRepository;

@Service
public class DepartmentService {
	
	private final DepartmentRepository repository;
	
	public DepartmentService(DepartmentRepository repository) {
		this.repository= repository;
	}
	public Department saveDepartment(Department department ){
		return repository.save(department);
	}
	
	public List<Department>getAllDepartments(){
		return repository.findAll();			
	}
	
	public Department getDepartmentById(Long id) {
		return repository.findById(id).orElse(null);
	}
	public Department updaDepartment(Long id, Department department) {
		department.setId(id);
		return repository.save(department);
	}
	public void deleteDepartment(Long id) {
		repository.deleteById(id);
	}

}
