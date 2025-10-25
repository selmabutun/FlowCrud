import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActvitiyComponent } from './actvitiy.component';

describe('ActvitiyComponent', () => {
  let component: ActvitiyComponent;
  let fixture: ComponentFixture<ActvitiyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActvitiyComponent]
    });
    fixture = TestBed.createComponent(ActvitiyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
