import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { PeopleState } from '../../services/state/people-state';
import { UserInfo } from "../user-info/user-info";

@Component({
  selector: 'app-users',
  templateUrl: './users.html',
  styleUrl: './users.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UserInfo],
})
export class Users {
  state = inject(PeopleState);
}
