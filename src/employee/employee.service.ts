/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';

@Injectable()
export class EmployeeService {
     employees = [
        {
            id: 1,
            name: 'Employee 1',
            salary: 1000,
        },
        {
            id: 2,
            name: 'Employee 2',
            salary: 2000,
        },
        {
            id: 3,
            name: 'Employee 3',
            salary: 3000,
        },
    ];

    getEmployees() {
        return this.employees;
    }
}
