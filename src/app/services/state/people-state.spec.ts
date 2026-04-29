import { TestBed } from '@angular/core/testing';

import { PeopleState } from './people-state';

describe('PeopleState', () => {
  let service: PeopleState;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PeopleState);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
