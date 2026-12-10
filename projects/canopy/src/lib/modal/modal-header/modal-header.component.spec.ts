import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MockComponent } from 'ng-mocks';

import { LgModalService } from '../modal.service';
import { LgIconComponent } from '../../icon';

import { LgModalHeaderComponent } from './modal-header.component';

describe('LgModalHeaderComponent', () => {
  let component: LgModalHeaderComponent;
  let fixture: ComponentFixture<LgModalHeaderComponent>;
  let modalServiceMock: Mocked<LgModalService>;

  beforeEach(async () => {
    modalServiceMock = {
      close: vi.fn(),
    } as unknown as Mocked<LgModalService>;

    await TestBed.configureTestingModule({
      imports: [ LgModalHeaderComponent, MockComponent(LgIconComponent) ],
      providers: [ { provide: LgModalService, useValue: modalServiceMock } ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LgModalHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have a class', () => {
    expect(fixture.nativeElement.getAttribute('class')).toContain('lg-modal-header');
  });

  it('should have an id', () => {
    component.id = 'test-2';
    fixture.detectChanges();

    expect(fixture.nativeElement.getAttribute('id')).toContain('test-2');
  });

  describe.each([ 1, 2, 3, 4, 5, 6 ])('with headingLevel %i', level => {
    beforeEach(() => {
      fixture = TestBed.createComponent(LgModalHeaderComponent);
      fixture.componentRef.setInput('headingLevel', level);
      fixture.detectChanges();
    });

    it('should render a title heading', () => {
      expect(fixture.nativeElement.querySelector(`h${level}`)).toBeTruthy();
    });

    it('should render a close button with an accessible name', () => {
      const button = fixture.nativeElement.querySelector('.lg-modal-header__close');

      expect(button).toBeTruthy();
      expect(button.textContent).toContain('Close modal');
    });
  });

  it('should close the modal when the close button is clicked', () => {
    const closedEmitterSpy = vi.spyOn(component.closed, 'emit');

    component.modalId = 'test';
    fixture.nativeElement.querySelector('.lg-modal-header__close').click();

    expect(closedEmitterSpy).toHaveBeenCalledTimes(1);
    expect(modalServiceMock.close).toHaveBeenNthCalledWith(1, 'test');
  });

  it('should close the modal on #close', () => {
    const closedEmitterSpy = vi.spyOn(component.closed, 'emit');

    component.modalId = 'test';
    component.close();

    expect(closedEmitterSpy).toHaveBeenCalledTimes(1);
    expect(modalServiceMock.close).toHaveBeenNthCalledWith(1, 'test');
  });
});
