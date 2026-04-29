import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Migdal {
  somthingChanged = new BehaviorSubject<number>(30);

}
