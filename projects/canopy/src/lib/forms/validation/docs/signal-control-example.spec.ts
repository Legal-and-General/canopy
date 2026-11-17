import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { SignalControlExampleComponent } from './signal-control-example';

describe('Signal control story examples', () => {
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

    fixture.nativeElement
      .querySelector('form')
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    fixture.detectChanges();
    await fixture.whenStable();
    expect(document.activeElement).toBe(fixture.nativeElement.querySelector('input'));
  });

  it.each([
    'select',
    'radio',
    'segment',
    'checkbox-group',
    'filter-single',
    'filter-multiple',
  ])('uses a colour-specific validation message for %s', kind => {
    const fixture = TestBed.createComponent(SignalControlExampleComponent);

    fixture.componentRef.setInput('kind', kind);
    fixture.detectChanges();

    fixture.nativeElement
      .querySelector('form')
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    fixture.detectChanges();

    const expected =
      kind === 'checkbox-group' || kind === 'filter-multiple'
        ? 'Select at least one colour'
        : 'Select a colour';

    expect(fixture.nativeElement.querySelector('lg-validation').textContent.trim()).toBe(
      expected,
    );
  });

  it.each([
    [ 'select', { choice: 'Red' } ],
    [ 'radio', { choice: 'red' } ],
    [ 'segment', { choice: 'red' } ],
    [ 'checkbox', { checked: true } ],
    [ 'checkbox-group', { choices: [ 'red' ] } ],
    [ 'filter-single', { choice: 'red' } ],
    [ 'filter-multiple', { choices: [ 'red' ] } ],
    [ 'date', { date: '2000-01-01' } ],
    [ 'sort-code', { sortCode: '123456' } ],
  ])('validates and clears the error for %s', (kind, value) => {
    const fixture = TestBed.createComponent(SignalControlExampleComponent);

    fixture.componentRef.setInput('kind', kind);
    fixture.detectChanges();

    fixture.nativeElement
      .querySelector('form')
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('lg-validation')).not.toBeNull();

    fixture.componentInstance.model.update(model => ({ ...model, ...value }));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('lg-validation')).toBeNull();
  });

  it('updates optional and disabled states from story inputs', () => {
    const fixture = TestBed.createComponent(SignalControlExampleComponent);

    fixture.componentRef.setInput('kind', 'checkbox-group');
    fixture.componentRef.setInput('optional', true);
    fixture.detectChanges();

    expect(fixture.componentInstance.fields.choices().valid()).toBe(true);

    fixture.componentRef.setInput('optional', false);
    fixture.detectChanges();

    expect(fixture.componentInstance.fields.choices().invalid()).toBe(true);

    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    expect(fixture.componentInstance.fields.choices().disabled()).toBe(true);
    expect(fixture.nativeElement.querySelector('input').disabled).toBe(true);
  });
});
