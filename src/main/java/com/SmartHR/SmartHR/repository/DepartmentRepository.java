package com.SmartHR.SmartHR.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.SmartHR.SmartHR.entity.Department;

public interface DepartmentRepository extends JpaRepository<Department, Long>
{

}
