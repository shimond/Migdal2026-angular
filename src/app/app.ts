import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';
import { Users } from "./components/users/users";
import { PeopleState } from './services/state/people-state';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Users],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  state = inject(PeopleState);
  selectedPerson = inject(PeopleState).FemaleCount;
  readonly title = signal('news2');
  readonly titleValue = "this is my title";
  readonly myObs = Observable.create();
  // title = "news2";

  onClick() {
    // this.title = "new title";
    // this.sendToServer(this.titleValue);
    this.title.set("asdads");
    var currentValue = this.title();

  }
  sendToServer(t: string)
  {}
}
