import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PersonService, Person } from '../person';

@Component({
  selector: 'app-list-person',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './list-person.html'
})
export class ListPersonComponent implements OnInit {

  people: Person[] = [];

  constructor(private service: PersonService) {}

  ngOnInit(): void {
    this.service.getPeople().subscribe((data: Person[]) => {
      console.log(data);
      this.people = data;
    });
  }

}