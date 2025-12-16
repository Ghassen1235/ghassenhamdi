import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDetailghassenhamdiComponent } from './user-detail-ghassen-hamdi.component';

describe('UserDetailghassenhamdiComponent', () => {
  let component: UserDetailghassenhamdiComponent;
  let fixture: ComponentFixture<UserDetailghassenhamdiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserDetailghassenhamdiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserDetailghassenhamdiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
