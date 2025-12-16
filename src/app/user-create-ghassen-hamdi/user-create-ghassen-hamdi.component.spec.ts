import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserCreateghassenhamdiComponent } from './user-create-ghassen-hamdi.component';

describe('UserCreateghassenhamdiComponent', () => {
  let component: UserCreateghassenhamdiComponent;
  let fixture: ComponentFixture<UserCreateghassenhamdiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserCreateghassenhamdiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserCreateghassenhamdiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
