import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListUserghassenhamdiComponent } from './list-user-ghassen-hamdi.component';

describe('ListUserghassenhamdiComponent', () => {
  let component: ListUserghassenhamdiComponent;
  let fixture: ComponentFixture<ListUserghassenhamdiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListUserghassenhamdiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListUserghassenhamdiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
