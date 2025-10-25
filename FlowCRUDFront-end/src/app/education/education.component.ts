import { Component, OnInit } from '@angular/core';
import { EducationDto } from '../../model/model';
import { AllService } from '../../service/all.service';
import { finalize } from 'rxjs';


@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css']
})
export class EducationComponent {
educations: EducationDto[] = [];
  selected: EducationDto = { name: '',category: '', date: new Date(),username:'' };
  message = '';
  isSuccess = false;
  selectedDateStr = this.toInputDate(this.selected.date);
loading = false;
error?: string;
  constructor(private allService: AllService) {}
  ngOnInit(): void {
    this.loadFromStorage();
  }

  save(): void {
  this.error = undefined;
  const d = this.fromInputDate(this.selectedDateStr);
  this.selected.date = d;

  if (!this.selected.name?.trim() || !this.selected.category?.trim() || !this.selected.username?.trim() || !this.selectedDateStr) {
    return;
  }
  const payload: EducationDto = {
    ...this.selected,
    // @ts-ignore - tipiniz string ise modelde güncelleyin
    date: new Date(d).toISOString(),
  };

  this.loading = true;

  this.allService.createEducation(payload)
    .pipe(finalize(() => this.loading = false))
    .subscribe({
      next: (created: EducationDto) => {
        const idx = this.educations.findIndex(a =>
          a.name.toLowerCase() === created.name.toLowerCase() &&
          a.category.toLowerCase() === created.category.toLowerCase() &&
          a.username.toLowerCase() === created.username.toLowerCase() &&
          this.sameDay(new Date(a.date as any), new Date(created.date as any))
        );

        if (idx > -1) {
          this.educations[idx] = { ...created };
        } else {
          this.educations = [{ ...created }, ...this.educations];
        }
      
          this.isSuccess = true;
        this.message = 'Education has been successfully created.';

      this.selected = { name: '',category: '', date: new Date(),username:'' };

        this.saveToStorage();
        this.reset();
      },
      error: (err) => {
       this.isSuccess = false;
        this.message = 'An error occurred while creating the education. Please try again.';
      }
    });
}

  remove(a: EducationDto): void {
    this.educations = this.educations.filter(x => !(x.name === a.name && x.category === a.category && x.username === a.username && this.sameDay(x.date, a.date)));
    this.saveToStorage();
    if (this.isSameSelected(a)) this.reset();
  }

  reset(): void {
    this.selected = { name: '',category: '', date: new Date(),username:'' };
    this.selectedDateStr = this.toInputDate(this.selected.date);
  }

  private loadFromStorage(): void {
    const raw = localStorage.getItem('educations');
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as Array<Omit<EducationDto, 'date'> & { date: string }>;
      this.educations = parsed.map(p => ({ ...p, date: new Date(p.date) }));
    } catch {
      this.educations = [];
    }
  }

  private saveToStorage(): void {
    const serializable = this.educations.map(a => ({ ...a, date: a.date.toISOString() }));
    localStorage.setItem('educations', JSON.stringify(serializable));
  }

  private toInputDate(d: Date): string {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  private fromInputDate(s: string): Date {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, (m ?? 1) - 1, d ?? 1);
  }

  private sameDay(d1: Date, d2: Date): boolean {
    return (
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  }

  private isSameSelected(a: EducationDto): boolean {
    return (
      a.name === this.selected.name &&
      a.category === this.selected.category &&
      a.username === this.selected.username &&
      this.sameDay(a.date, this.selected.date)
    );
    }

    isEditing(): boolean {
  return this.educations.some(a =>
    a.name === this.selected.name &&
    a.category === this.selected.category &&
     a.username === this.selected.username &&
    this.sameDay(new Date(a.date), this.selected.date) 
  );
}
}
