const obj = {
    company: "ABC Pvt. Ltd.",
    departments: [
      {
        name: "Engineering",
        teams: [
          {
            name: "Backend",
            employees: [
              { id: 1, name: "Amit", salary: 85000 },
              { id: 2, name: "Neha", salary: 95000 }
            ]
          },
          {
            name: "Frontend",
            employees: [
              { id: 3, name: "Kiran", salary: 78000 },
              { id: 4, name: "Ravi", salary: 72000 }
            ]
          }
        ]
      },
      {
        name: "Marketing",
        teams: [
          {
            name: "Digital",
            employees: [
              { id: 5, name: "Priya", salary: 60000 },
              { id: 6, name: "Vishal", salary: 55000 }
            ]
          },
          {
            name: "Branding",
            employees: [
              { id: 7, name: "Divya", salary: 58000 }
            ]
          }
        ]
      },
      {
        name: "HR",
        teams: []
      }
    ]
  };
  
  let employeeNames = [];
  let employeeSalaries = [];
  
  obj.departments.map((department) => {
    department.teams.map((team) => {
      team.employees.map((employee) => {
        employeeNames.push(employee.name);
        employeeSalaries.push(employee.salary);
      });
    });
  });
  
  console.log("All Employee Names:", employeeNames);
  console.log("All Employee Salaries:", employeeSalaries);
  
  let departmentSummary = [];
  
  obj.departments.map((department) => {
    let totalSalary = 0;
    let headcount = 0;
  
    department.teams.map((team) => {
      team.employees.map((employee) => {
        totalSalary += employee.salary;
        headcount += 1;
      });
    });
  
    departmentSummary.push({
      department: department.name,
      totalSalary: totalSalary,
      headcount: headcount
    });
  });
  
  