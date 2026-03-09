import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPerson } from './list-person';

describe('ListPerson', () => {
  let component: ListPerson;
  let fixture: ComponentFixture<ListPerson>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListPerson],
    }).compileComponents();

    fixture = TestBed.createComponent(ListPerson);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
