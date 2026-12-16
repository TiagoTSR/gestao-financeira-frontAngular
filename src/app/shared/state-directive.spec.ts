import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { StateDirective } from './state-directive';

@Component({
  standalone: true,
  imports: [FormsModule, StateDirective],
  template: `<input type="text" appState [(ngModel)]="uf">`
})
class TestHostComponent {
  uf = '';
}

describe('StateDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let inputEl: HTMLInputElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    inputEl = fixture.debugElement.query(By.css('input')).nativeElement;
  });

  it.each([
    ['sp', 'SP'],
    ['mgs', 'MG'],
    ['r1j#', 'RJ']
  ])('deve formatar %s como %s', (entrada, esperado) => {
    inputEl.value = entrada;
    inputEl.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(inputEl.value).toBe(esperado);
  });
});
