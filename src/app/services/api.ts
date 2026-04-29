import { Injectable } from '@angular/core';
import { delay, map, ObjectUnsubscribedError, Observable, of } from 'rxjs';
import { Person } from '../models/person.model';

@Injectable({
  providedIn: 'root',
})
export class Api {

  addPerson() {
    return this.getMockPeople().pipe(map(res => [...res, {
      id: 11,
      age: 32,
      name: 'Naame',
      email: 'Naama@gmail.com',
      gender: 'F'
    }])) as Observable<Person[]>;

  }

  getMockPeople(): Observable<Person[]> {
    const mockPeople: Person[] = [
      {
        id: 1,
        name: 'Alice Johnson',
        age: 28,
        email: 'alice.johnson@example.com',
        gender: 'F',
      },
      {
        id: 2,
        name: 'Bob Smith',
        age: 35,
        email: 'bob.smith@example.com',
        gender: 'M',
      },
      {
        id: 3,
        name: 'Carol White',
        age: 31,
        email: 'carol.white@example.com',
        gender: 'F',
      },
      {
        id: 4,
        name: 'David Brown',
        age: 42,
        email: 'david.brown@example.com',
        gender: 'M',
      },
      {
        id: 5,
        name: 'Eve Davis',
        age: 26,
        email: 'eve.davis@example.com',
        gender: 'F',
      },
      {
        id: 6,
        name: 'Frank Wilson',
        age: 38,
        email: 'frank.wilson@example.com',
        gender: 'M',
      },
      {
        id: 7,
        name: 'Grace Taylor',
        age: 29,
        email: 'grace.taylor@example.com',
        gender: 'F',
      },
      {
        id: 8,
        name: 'Henry Anderson',
        age: 45,
        email: 'henry.anderson@example.com',
        gender: 'M',
      },
      {
        id: 9,
        name: 'Iris Thompson',
        age: 33,
        email: 'iris.thompson@example.com',
        gender: 'Other',
      },
      {
        id: 10,
        name: 'Jack Martinez',
        age: 27,
        email: 'jack.martinez@example.com',
        gender: 'M',
      },
    ];
    return of(mockPeople).pipe(delay(2000));
  }
}
