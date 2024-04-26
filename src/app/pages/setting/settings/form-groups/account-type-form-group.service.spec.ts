/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { AccountTypeFormGroupService } from './account-type-form-group.service';

describe('Service: AccountTypeFormGroup', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AccountTypeFormGroupService]
    });
  });

  it('should ...', inject([AccountTypeFormGroupService], (service: AccountTypeFormGroupService) => {
    expect(service).toBeTruthy();
  }));
});
