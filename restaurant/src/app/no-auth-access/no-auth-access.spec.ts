import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoAuthAccess } from './no-auth-access';

describe('NoAuthAccess', () => {
  let component: NoAuthAccess;
  let fixture: ComponentFixture<NoAuthAccess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoAuthAccess]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoAuthAccess);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
