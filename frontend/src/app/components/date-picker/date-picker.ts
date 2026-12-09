
import {
  Component,
  ElementRef,
  HostListener,
  forwardRef,
  inject
} from '@angular/core';

import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR
} from '@angular/forms';

@Component({
  selector: 'app-date-picker',
  standalone: true,
  templateUrl: './date-picker.html',
  styleUrl: './date-picker.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DatePickerComponent),
      multi: true
    }
  ]
})
export class DatePickerComponent implements ControlValueAccessor {

  private element = inject(ElementRef);

  readonly today = new Date();

  readonly months = [
    'Janeiro',
    'Fevereiro',
    'Março',
    'Abril',
    'Maio',
    'Junho',
    'Julho',
    'Agosto',
    'Setembro',
    'Outubro',
    'Novembro',
    'Dezembro'
  ];

  readonly weekdays = [
    'Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'
  ];

  month = this.today.getMonth();
  year = this.today.getFullYear();

  value = '';
  opened = false;
  disabled = false;

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  get years(): number[] {
    const start = Math.min(
      this.today.getFullYear() - 100,
      this.year
    );

    const end = Math.max(
      this.today.getFullYear() + 100,
      this.year
    );

    return Array.from(
      { length: end - start + 1 },
      (_, index) => start + index
    );
  }

  get days(): (number | null)[] {
    const firstDay = new Date(
      this.year,
      this.month,
      1
    ).getDay();

    const totalDays = new Date(
      this.year,
      this.month + 1,
      0
    ).getDate();

    const cells: (number | null)[] = [
      ...Array(firstDay).fill(null),
      ...Array.from(
        { length: totalDays },
        (_, index) => index + 1
      )
    ];

    while (cells.length % 7 !== 0) {
      cells.push(null);
    }

    return cells;
  }

  get formattedValue(): string {
    if (!this.value) {
      return '';
    }

    const [year, month, day] = this.value.split('-');

    return `${day}/${month}/${year}`;
  }

  writeValue(value: string | null): void {
    this.value = value || '';
    this.syncCalendar();
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled = disabled;

    if (disabled) {
      this.opened = false;
    }
  }

  toggleCalendar(): void {
    if (this.disabled) {
      return;
    }

    if (this.opened) {
      this.closeCalendar();
      return;
    }

    this.syncCalendar();
    this.opened = true;
  }

  closeCalendar(): void {
    if (!this.opened) {
      return;
    }

    this.opened = false;
    this.onTouched();
  }

  changeMonth(amount: number): void {
    const date = new Date(
      this.year,
      this.month + amount,
      1
    );

    this.month = date.getMonth();
    this.year = date.getFullYear();
  }

  selectMonth(value: string): void {
    this.month = Number(value);
  }

  selectYear(value: string): void {
    this.year = Number(value);
  }

  selectDay(day: number): void {
    if (this.disabled) {
      return;
    }

    this.updateValue(
      this.createDate(this.year, this.month, day)
    );
  }

  selectToday(): void {
    this.updateValue(
      this.createDate(
        this.today.getFullYear(),
        this.today.getMonth(),
        this.today.getDate()
      )
    );
  }

  clear(): void {
    this.updateValue('');
  }

  isSelected(day: number): boolean {
    return this.value === this.createDate(
      this.year,
      this.month,
      day
    );
  }

  isToday(day: number): boolean {
    return (
      day === this.today.getDate() &&
      this.month === this.today.getMonth() &&
      this.year === this.today.getFullYear()
    );
  }

  private updateValue(value: string): void {
    if (this.disabled) {
      return;
    }

    this.value = value;
    this.onChange(value);
    this.onTouched();
    this.opened = false;
    this.syncCalendar();
    this.focusTrigger();
  }

  private syncCalendar(): void {
    if (this.value) {
      const [year, month] = this.value
        .split('-')
        .map(Number);

      this.year = year;
      this.month = month - 1;
    } else {
      this.year = this.today.getFullYear();
      this.month = this.today.getMonth();
    }
  }

  private createDate(
    year: number,
    month: number,
    day: number
  ): string {
    return [
      String(year).padStart(4, '0'),
      String(month + 1).padStart(2, '0'),
      String(day).padStart(2, '0')
    ].join('-');
  }

  private focusTrigger(): void {
    this.element.nativeElement
      .querySelector('.date-trigger')
      ?.focus();
  }

  @HostListener('document:click', ['$event'])
  handleOutsideClick(event: MouseEvent): void {
    if (
      this.opened &&
      !this.element.nativeElement.contains(event.target)
    ) {
      this.closeCalendar();
    }
  }

  @HostListener('keydown.escape', ['$event'])
  handleEscape(event: Event): void {
    if (this.opened) {
      event.stopPropagation();
      this.closeCalendar();
      this.focusTrigger();
    }
  }
}
