import { Component, computed, Input, input, output } from '@angular/core';
import { Person } from '../../models/person.model';

@Component({
  selector: 'app-user-info',
  imports: [],
  templateUrl: './user-info.html',
  styleUrl: './user-info.scss',
})
export class UserInfo {

  person = input.required<Person>()
  isYoung = computed(() => this.person().age < 40)
}
