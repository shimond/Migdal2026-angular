import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { Person } from '../../models/person.model';
import { Api } from '../api';
import { setAlternateWeakRefImpl } from '@angular/core/primitives/signals';

@Injectable({
  providedIn: 'root',
})
export class PeopleState {

  #api = inject(Api);
  isBusy = signal(true);
  people = signal<Person[]>([]);
  FemaleCount = computed(() => this.people().filter(o => o.gender == 'F').length);
  selectedPerson = signal<Person | null>(null)


  constructor() {
    this.load();
    effect(() => {
      console.log("Changed : " + this.people().length)
    });
  }

  load() {
    this.isBusy.set(true);
    this.#api.getMockPeople().subscribe(result => {
      this.people.set(result);
      this.isBusy.set(false);
    });
  }

  addPerson() {
    this.isBusy.set(true);

    this.#api.addPerson().subscribe(result => {
      this.people.set(result);
      this.isBusy.set(false);
    });

  }

  setSelectedPerson(personId: number) {
    const selected = this.people().find(x => x.id == personId);
    if (selected) {
      this.selectedPerson.set(selected);
    }
  }

}
