import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-employee-create',
  templateUrl: './employee-create.component.html',
  styleUrls: ['./employee-create.component.css']
})
export class EmployeeCreateComponent implements OnInit {

  form: FormGroup;
  error: any;

  constructor(private router: Router, private service: EmployeeService, private route: ActivatedRoute, private formBuilder: FormBuilder) { }

  ngOnInit() {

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
          Validators.pattern("^0039\/[0-9]{10,10}$"),
        ]
      ],
      married: ['0',
        [
          Validators.required,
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

    //debugger;

    if (form.invalid)
      return;

    this.service.postEmployee(form.value)
      .subscribe({
        next: () => {
          form.reset();
          this.router.navigate(["/employee-list"]);
        },
        error: (err: HttpErrorResponse) => {
          this.error = err.message;
        },
        complete: () => {
          console.log('complete');
        }
      });
  }



  checkPhone(ref){

    this.service.checkNumber(ref.value).subscribe({
      next: (res: any) => {

        if (!res.available){
          this.form.controls.phoneNumber.setErrors({ customError: "phone number is already used by another employee"});
        }
      }
    });
  }

  checkEmail(ref){
    this.service.checkEmail(ref.value).subscribe({
      next: (res:any) => {

        if(!res.available){
          this.form.controls.email.setErrors({customError: "email address is already used by another employee"});
        }
      }
    });
  }


}
