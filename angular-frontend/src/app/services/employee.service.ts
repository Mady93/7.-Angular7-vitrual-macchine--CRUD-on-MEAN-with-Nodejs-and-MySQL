import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  EmployeeAPIBaseUrl = 'http://localhost:3000/employee/';

  constructor(private http: HttpClient) { }

  handleError(err: HttpErrorResponse): Observable<never> {
    switch (err.status) {
      case 404:
        return throwError(() => new Error('User not found: ' + err.status));
      case 401:
        return throwError(() => new Error('Unauthorized: ' + err.status));
      case 403:
        return throwError(() => new Error('Forbidden: ' + err.status));
      case 500:
        return throwError(() => new Error('Internal Server Error: ' + err.status));
      default:
        return throwError(() => new Error('An error occurred: ' + err.status));
    }
  }

  getEmployes(): Observable<Employee[]> {
    return this.http.get<any>(this.EmployeeAPIBaseUrl + 'all').pipe(
      catchError((err: HttpErrorResponse) => this.handleError(err))
    )
  }


  getEmployeeById(emp_id: number): Observable<Employee> {

    return this.http.get<any>(this.EmployeeAPIBaseUrl + emp_id + '/one').pipe(
      catchError((err: HttpErrorResponse) => this.handleError(err))
    );
  }


  postEmployee(employee: Employee): Observable<Employee> {
    const headers = { 'Content-Type': 'application/json' };
    const body = JSON.stringify(employee);

    if (
      !employee.name ||
      !employee.email ||
      !employee.designation ||
      !employee.phoneNumber ||
      !employee.gender
    ) {
      return throwError(() => new HttpErrorResponse({ status: 406, statusText: 'Not Acceptable' }));
    }

    return this.http.post<Employee>(this.EmployeeAPIBaseUrl + 'create', body, { headers: headers }).pipe(
      catchError((err: HttpErrorResponse) => this.handleError(err))
    );
  }


  putEmployeeById(employee: Employee): Observable<Employee> {
    const headers = { 'content-type': 'application/json' };
    const body = JSON.stringify(employee);
    const addr = this.EmployeeAPIBaseUrl + employee.emp_id + '/update/';

    return this.http.put<Employee>(addr, body, { headers: headers }).pipe(
      catchError((err: HttpErrorResponse) => this.handleError(err))
    );
  }


  deleteEmployeeById(emp_id: number): Observable<void> {
    return this.http.delete<void>(this.EmployeeAPIBaseUrl + emp_id + '/delete').pipe(
      catchError((err: HttpErrorResponse) => this.handleError(err))
    );
  }


  //controllo phoneNumber - angular form
  checkNumber(phoneNum: string, emp_id?: number): Observable<any> {

    let params = { "num": phoneNum };
    if (emp_id != null) params["id"] = emp_id;

    return this.http.get<any>("http://127.0.0.1:3000/employee/checkPhoneNumber", { params: params });
    // return this.http.get<any>("http://127.0.0.1:3000/employee/checkPhoneNumber?id="+emp_id+"&num="+phoneNum);
  }



  //controllo email - angular form
  checkEmail(email: string, emp_id?: number): Observable<any> {

    //debugger;

    let params = { "email": email };
    if (emp_id != null) params["id"] = emp_id;

    return this.http.get<any>("http://127.0.0.1:3000/employee/checkEmail", { params: params });
    //return this.http.get<any>("http://127.0.0.1:3000/employee/checkEmail?id="+emp_id+"&email="+email);
  }

}
