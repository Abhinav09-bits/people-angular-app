import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Person {
  _id?: string;
  name: string;
  age: number;
  gender: string;
  mobile: string;
}

@Injectable({
  providedIn: 'root'
})
export class PersonService {

  private api = 'http://localhost:3000/api/person';

  constructor(private http: HttpClient) {}

  // Get all people
  getPeople(): Observable<Person[]> {
    return this.http.get<Person[]>(this.api);
  }

  // Get one person
  getPerson(id: string): Observable<Person> {
    return this.http.get<Person>(`${this.api}/${id}`);
  }

  // Update person
  updatePerson(id: string, data: Person): Observable<any> {
    return this.http.put(`${this.api}/${id}`, data);
  }

  // Delete person
  deletePerson(id: string): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }
}