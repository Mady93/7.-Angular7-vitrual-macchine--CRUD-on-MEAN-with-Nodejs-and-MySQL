import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Employee } from 'src/app/models/employee';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {

  employes:Employee[] = [];
  error: any;

  path= '../../../assets/img/logo.png';

  constructor(private service: EmployeeService) { }

  ngOnInit() {
    this.getEmployes();
  }

  getEmployes() {
    this.service.getEmployes().subscribe({
      next: (res) => {
        this.employes = res;
      },
      error: (err: HttpErrorResponse) => {
        this.error = err;
      },
      complete: () => {
        console.log('complete');
      }
    })
  }


  deleteById(emp_id: number) {
    this.service.deleteEmployeeById(emp_id).subscribe({
      next: () => {
        this.getEmployes();
      },
      error:(err:HttpErrorResponse)=>{
        this.error = err;
      },
      complete:()=>{
        console.log('complete');
      }
    })
  }

}
