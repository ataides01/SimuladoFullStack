import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlunoAdd } from './aluno-add';

describe('AlunoAdd', () => {
  let component: AlunoAdd;
  let fixture: ComponentFixture<AlunoAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlunoAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlunoAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
