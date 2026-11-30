import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { SignalControlExampleComponent } from './signal-control-example';

describe('Signal control story examples', () => {
  it('does not add a placeholder option to the select example', () => {
    const fixture = TestBed.createComponent(SignalControlExampleComponent);

    fixture.componentRef.setInput('kind', 'select');
    fixture.detectChanges();

    const select = fixture.nativeElement.querySelector('select') as HTMLSelectElement;
    const options = Array.from(select.options);

    expect(options.map(option => option.textContent?.trim())).toEqual([
      'Red',
      'Blue',
      'Green',
      'Yellow',
    ]);
  });

  it('matches the Reactive Forms radio and segment default selections', () => {
    const fixture = TestBed.createComponent(SignalControlExampleComponent);

    fixture.componentRef.setInput('kind', 'radio');
    fixture.detectChanges();

    expect(
      (fixture.nativeElement.querySelector('input[value="red"]') as HTMLInputElement)
        .checked,
    ).toBe(true);

    fixture.componentRef.setInput('kind', 'segment');
    fixture.detectChanges();

    expect(
      Array.from(fixture.nativeElement.querySelectorAll('input[type="radio"]')).some(
        (input: HTMLInputElement) => input.checked,
      ),
    ).toBe(false);
  });

  it.each([ 'checkbox-group', 'filter-multiple' ])(
    'matches the Reactive Forms %s default selection',
    kind => {
      const fixture = TestBed.createComponent(SignalControlExampleComponent);

      fixture.componentRef.setInput('kind', kind);
      fixture.detectChanges();

      const red = fixture.nativeElement.querySelector(
        'input[value="red"]',
      ) as HTMLInputElement;

      expect(red.checked).toBe(true);
    },
  );

  it.each([
    'radio',
    'segment',
    'checkbox-group',
    'filter-single',
    'filter-multiple',
    'date',
  ])('focuses the %s fieldset only for the story focus control', async kind => {
    const fixture = TestBed.createComponent(SignalControlExampleComponent);

    fixture.componentRef.setInput('kind', kind);
    fixture.componentRef.setInput('focus', true);
    fixture.detectChanges();
    await fixture.whenStable();

    const fieldset = fixture.nativeElement.querySelector(
      'fieldset',
    ) as HTMLFieldSetElement;

    expect(document.activeElement).toBe(fieldset);
    expect(fieldset.tabIndex).toBe(-1);
    fixture.componentRef.setInput('focus', false);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fieldset.hasAttribute('tabindex')).toBe(false);
  });

  it('updates the disabled state from the story input', () => {
    const fixture = TestBed.createComponent(SignalControlExampleComponent);

    fixture.componentRef.setInput('kind', 'checkbox-group');
    fixture.detectChanges();

    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    expect(fixture.componentInstance.fields.choices().disabled()).toBe(true);
    expect(fixture.nativeElement.querySelector('input').disabled).toBe(true);
  });
});
