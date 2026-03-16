import { TestBed } from '@angular/core/testing';

import { ServerStudentService } from './server-student.service';

describe('ServerStudentService', () => {
  let service: ServerStudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServerStudentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
