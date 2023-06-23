import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from 'src/app/models/employee';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-employee-edit',
  templateUrl: './employee-edit.component.html',
  styleUrls: ['./employee-edit.component.css']
})
export class EmployeeEditComponent implements OnInit {
  employeeId: number;
  form: FormGroup;
  error: any;

  constructor(private router: Router, private service: EmployeeService, private route: ActivatedRoute, private formBuilder: FormBuilder) { }

  ngOnInit(): void {
    this.employeeId = this.route.snapshot.params['emp_id'];

    if (this.employeeId) {

      this.service.getEmployeeById(this.employeeId).subscribe({
        next:(employee: Employee) =>{
          this.form.patchValue({
            name: employee.name,
            email: employee.email,
            designation: employee.designation,
            phoneNumber: employee.phoneNumber,
            married: employee.married,
            gender: employee.gender
          });
        },
        error:(error: HttpErrorResponse) =>{
          this.error = error.message;
        },
        complete:() =>{
          console.log('Get emp_id on employee-edit-component competed!')
        }
      });
    }

// only number pattern: "^[0-9]*$"
// caracters and empty space pattern: "^[a-zA-Z\^\s o \s$]*$"
// only caracters pattern: "[a-zA-Z\s]+$"
// email pattern: "^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$"
//italian pattern phone number: ^(?:\+(?:39\/|\d{2})|00(?:39\/|\d{4}))\d{10,10}$


//                            pattern da migliorare perche non ancora perfetto:
// only one / , only one + or 00, and numbers - international phone number 0-14 numbers:  "^(?:\+|00)((?:9[679]|8[035789]|6[789]|5[90]|42|3[578]|2[1-689])|9[0-58]|8[1246]|6[0-6]|5[1-8]|4[013-9]|3[0-469]|2[70]|7|1)(?:\W*\d){0,13}\d$"
//  ^(\+|00)((?:9[679]|8[035789]|6[789]|5[90]|42|3[578]|2[1-689])|9[0-58]|8[1246]|6[0-6]|5[1-8]|4[013-9]|3[0-469]|2[70]|7|1)(?:\W*\d){0,13}\d$




    this.form = this.formBuilder.group({
      name: ['',
      [
        Validators.required,
        Validators.pattern("^[a-zA-Z\^\s o \s$]*$"),
        Validators.minLength(2)
      ]
    ],
    email: ['',
      [
      Validators.required,
      Validators.pattern("^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$"),
      ]
    ],
    designation: ['',
      [
      Validators.required,
      Validators.pattern("[a-zA-Z\s]+$"),
      Validators.minLength(2)
      ]
    ],
    phoneNumber: ['',
      [
      Validators.required,
      Validators.pattern("^0039\/[0-9]{10,10}$")
      ]
    ],
    married: ['',
      [
      Validators.required
      ]
    ],
    gender: ['',
      [
      Validators.required,
      Validators.pattern("[a-zA-Z\s]+$"),
      Validators.minLength(4),
      Validators.maxLength(6)
      ]
    ]
    });
  }

  getName() {
    return this.form.get("name");
  }

  getEmail() {
    return this.form.get("email");
  }

  getDesignation() {
    return this.form.get("designation");
  }

  getPhoneNumber() {
    return this.form.get("phoneNumber");
  }

  getMarried() {
    return this.form.get("married");
  }

  getGender() {
    return this.form.get("gender");
  }


  
  submit(form: FormGroup) {
    if (form.invalid) {
      return;
    }

    const employee: Employee = {
      emp_id: this.employeeId,
      name: form.value.name,
      email: form.value.email,
      designation: form.value.designation,
      phoneNumber: form.value.phoneNumber,
      married: form.value.married,
      gender: form.value.gender
    };

    if (window.confirm('Are you sure you want to update this employee?')) {

      this.service.putEmployeeById(employee).subscribe({
        next:() => {
          this.router.navigate(['/employee-list']);
        },
        error:(error: HttpErrorResponse) => {
          this.error = error.message;
        }
      });
    }
  }


  checkPhone(ref){

    this.service.checkNumber(ref.value, this.employeeId).subscribe({
      next: (res: any) => {

        if (!res.available){
          this.form.controls.phoneNumber.setErrors({ customError: "phone number is already used by another employee"});
        }
      }
    });
  }

  
  checkEmail(ref){
    this.service.checkEmail(ref.value, this.employeeId).subscribe({
      next: (res:any) => {

        if(!res.available){
          this.form.controls.email.setErrors({customError: "email address is already used by another employee"});
        }
      }
    });
  }


}