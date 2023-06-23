import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Employee } from 'src/app/models/employee';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {

  path = '../../../assets/img/logo.png';
  error: any;
  allEmployes: Employee[] = [];
  filteredEmployes: Employee[] = [];
  searchValue: string;

  constructor(private route: ActivatedRoute, private service:EmployeeService) { }

  ngOnInit() {

    this.route.queryParams.subscribe(params => {
      this.searchValue = params['str'];

      this.service.getEmployes().subscribe({
        next:( employes)=>{
          this.allEmployes = employes;
          this.filterEmployes();
        },
        error:(error:HttpErrorResponse)=>{
          console.error(error.message);
        }
      })
    });
  }

  filterEmployes(): void {
    if (this.searchValue) {
      this.filteredEmployes = this.allEmployes.filter(employee =>
        this.matchSearchValue(employee, this.searchValue)
      );
    } else {
      this.filteredEmployes = [];
    }
  }


  
  matchSearchValue(employee: Employee, searchValue: string): boolean {
    const nameMatch = employee.name.includes(searchValue);
    const emailMatch = employee.email.includes(searchValue);
    const designationMatch = employee.designation.includes(searchValue);
    const phoneNumberMatch = employee.phoneNumber.includes(searchValue);
    const marriedMatch = employee.married.toString().includes(searchValue);
    const genderMatch = employee.gender.includes(searchValue);
  
    return nameMatch || emailMatch || designationMatch || phoneNumberMatch || marriedMatch || genderMatch;
  }


  deleteById(emp_id: number) {
    this.service.deleteEmployeeById(emp_id).subscribe({
      next: () => {
      },
      error: (err: HttpErrorResponse) => {
        console.error(err);
        this.error = err.message;
      },
      complete: () => {
        console.log('complete');
      }
    });
  } 

}
