import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-error',
  templateUrl: './error.component.html',
  styleUrls: ['./error.component.css']
})
export class ErrorComponent implements OnInit {

  serverStatus: boolean = false;
  isFirstLoad: boolean = true;
  isRefreshing: boolean = false;

  errore = {
    "error": {
      "code": 404,
      "message": "Http failure response for http://localhost:3000/employee/all"
    }
  }


  constructor(private httpClient: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.checkServerStatus1();
  }

  checkServerStatus1(): void {
    //debugger;
    // Eseguo una chiamata al server per verificare lo stato
    this.httpClient.get('http://localhost:3000/employee/all').subscribe({
      next: () => {
        // Se la chiamata ha successo, il server è nuovamente accessibile
        setTimeout(() => {
          this.router.navigate(['/home']);
        }, 2000);

      },
      error: () => {
  
      },
      complete: () => {
        console.log("completed error componet!");
      }
    });
  }

}
