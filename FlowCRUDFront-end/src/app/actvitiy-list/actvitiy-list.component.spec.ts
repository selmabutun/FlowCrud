import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActvitiyListComponent } from './actvitiy-list.component';

describe('ActvitiyListComponent', () => {
  let component: ActvitiyListComponent;
  let fixture: ComponentFixture<ActvitiyListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActvitiyListComponent]
    });
    fixture = TestBed.createComponent(ActvitiyListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
