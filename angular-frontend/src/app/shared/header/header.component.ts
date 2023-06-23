import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { faAdd, faHome, faNewspaper, faPlateWheat } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  @Output() searchEvent: EventEmitter<string> = new EventEmitter<string>();

  iconaHome = faHome;
  iconaEmployee = faNewspaper;
  iconaInsert = faAdd;
  button = faPlateWheat;

  searchValue: string;

  constructor(private router:Router) {}

  ngOnInit(): void {}

  performSearch(): void {
    if (this.searchValue) {
      this.router.navigate(['/search'], { queryParams: { str: this.searchValue } });
      this.searchEvent.emit(this.searchValue);
      this.searchValue = '';
    }
  }
}

