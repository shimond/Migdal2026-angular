import { TestBed } from '@angular/core/testing';

import { Migdal } from './migdal';

describe('Migdal', () => {
  let service: Migdal;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Migdal);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
