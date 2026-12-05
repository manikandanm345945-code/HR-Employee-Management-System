package com.SmartHR.SmartHR.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.SmartHR.SmartHR.entity.Employees;

public interface EmployeeRepository extends JpaRepository<Employees, Long> {

}
