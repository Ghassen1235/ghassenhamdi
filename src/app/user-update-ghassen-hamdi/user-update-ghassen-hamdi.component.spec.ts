import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserUpdateNasmaHmemComponent } from './user-update-ghassen-hamdi.component';

describe('UserUpdateghassenhamdiComponent', () => {
  let component: UserUpdateghassenhamdiComponent;
  let fixture: ComponentFixture<UserUpdateghassenhamdiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserUpdateghassenhamdiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserUpdateghassenhamdiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
