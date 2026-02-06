import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TecnologiaEmergenteKatiaPerdomo } from './tecnologia-emergente-katia-perdomo';

describe('TecnologiaEmergenteKatiaPerdomo', () => {
  let component: TecnologiaEmergenteKatiaPerdomo;
  let fixture: ComponentFixture<TecnologiaEmergenteKatiaPerdomo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TecnologiaEmergenteKatiaPerdomo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TecnologiaEmergenteKatiaPerdomo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
