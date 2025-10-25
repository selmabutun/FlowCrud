import { Component, OnInit } from '@angular/core';
import { EducationDto } from '../../model/model';
import { AllService } from '../../service/all.service';

type SortKey = 'name' | 'category' |'username';
type SortDir = 'asc' | 'desc';

@Component({
  selector: 'app-education-list',
  templateUrl: './education-list.component.html',
  styleUrls: ['./education-list.component.css']
})
export class EducationListComponent implements OnInit{
  // ===== data =====
    educations: EducationDto[] = [];
    view: EducationDto[] = [];
  
    // ===== ui state =====
    loading = false;
    error?: string;
  
    // ===== filters / sort =====
    query = '';
    sortKey: SortKey = 'username';
    sortDir: SortDir = 'asc';
  
    // ===== paging =====
    page = 1;
    pageSize = 8;
    total = 0;
    totalPages = 1;
  
    // ===== UPDATE MODAL STATE =====
    showModal = false;
    saving = false;
    editingEducation: EducationDto | null = null;
  
    // ===== DELETE MODAL STATE =====
    showDeleteConfirm = false;
    deleting = false;
    educationToDelete?: EducationDto | null;
    toastMsg = ''; // (opsiyonel) başarı mesajı
  
    constructor(private allService: AllService) {}
  
    ngOnInit(): void {
      this.getAllEducation();
    }
  
    // -------- data load
    getAllEducation(): void {
      this.loading = true;
      this.error = undefined;
  
      this.allService.getAllEducation().subscribe({
        next: (educations) => {
          this.educations = educations ?? [];
          this.apply();
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.error = 'Educations could not be loaded.';
          this.loading = false;
        }
      });
    }
  
    // -------- list ui
    onSearch(q: string) {
      this.query = q.trim().toLowerCase();
      this.page = 1;
      this.apply();
    }
    onSortKey(k: SortKey) {
      this.sortKey = k;
      this.page = 1;
      this.apply();
    }
    toggleSortDir() {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
      this.apply();
    }
    trackById = (_: number, u: EducationDto) => (u as any).id ?? `${u.name}-${u.category}-${u.date}-${u.username}`;
  
    // -------- pipeline: filter -> sort -> paginate
    private apply() {
      const filtered = this.educations.filter(u => {
        const name = (u.name ?? '').toLowerCase();
        const category = (u.category ?? '').toLowerCase();
        const username = (u.username ?? '').toLowerCase();
        return !this.query || name.includes(this.query) || category.includes(this.query) || username.includes(this.query);
      });
  
      filtered.sort((a, b) => {
        const va = (this.sortKey === 'name' ? (a.name ?? '') : (a.category ?? '')).toLowerCase();
        const vb = (this.sortKey === 'username' ? (b.username ?? '') : (b.category ?? '')).toLowerCase();
        const cmp = va.localeCompare(vb);
        return this.sortDir === 'asc' ? cmp : -cmp;
      });
  
      this.total = filtered.length;
      this.totalPages = Math.max(1, Math.ceil(this.total / this.pageSize));
      const start = (this.page - 1) * this.pageSize;
      const end = start + this.pageSize;
      this.view = filtered.slice(start, end);
    }
  
    gotoPage(p: number) {
      const c = Math.min(Math.max(1, p), this.totalPages);
      if (c !== this.page) { this.page = c; this.apply(); }
    }
    prev() { this.gotoPage(this.page - 1); }
    next() { this.gotoPage(this.page + 1); }
  
    // ================== UPDATE ==================
    onUpdate(u: EducationDto) {
      this.editingEducation = JSON.parse(JSON.stringify(u));
      this.showModal = true;
      setTimeout(() => document.getElementById('nameInput')?.focus(), 0);
    }
  
    cancelUpdate() {
      this.showModal = false;
      this.editingEducation = null;
      this.saving = false;
    }
  
    saveUpdate() {
      if (!this.editingEducation) return;
      this.saving = true;
  
      this.allService.updateEducation(this.editingEducation).subscribe({
        next: (updated) => {
          // listedeki kaydı güncelle
          const idKey = (updated as any).id;
          let ix = -1;
          if (idKey != null) ix = this.educations.findIndex(x => (x as any).id === idKey);
          if (ix === -1) ix = this.educations.findIndex(x => x.category === updated.category);
          if (ix > -1) this.educations[ix] = updated;
  
          this.apply();
          this.cancelUpdate();
        },
        error: (err) => {
          console.error(err);
          this.saving = false;
          alert('Update failed. Please try again.');
        }
      });
    }
  
    // ================== DELETE ==================
    openDelete(u: EducationDto) {
      this.educationToDelete = u;
      this.showDeleteConfirm = true;
    }
  
    cancelDelete() {
      this.showDeleteConfirm = false;
      this.educationToDelete = null;
    }
  
  confirmDelete() {
    if (!this.educationToDelete) return;
    this.deleting = true;
  console.log(this.educationToDelete);
    const guid = (this.educationToDelete as any).uid ?? (this.educationToDelete as any).uId ?? (this.educationToDelete as any).uId;
    if (!guid) {
      this.deleting = false;
      alert('Education GUID is missing.');
      return;
    }
  
    // Optimistic UI: önce listeden çıkar, hata olursa geri al
    const backup = [...this.educations];
    this.educations = this.educations.filter(x =>
      ((x as any).guid ?? (x as any).Guid ?? (x as any).uId) !== guid
    );
    this.apply();
  
    this.allService.deleteEducation(guid).subscribe({
      next: (deletedEducation) => {
        this.deleting = false;
        this.cancelDelete();
        this.toast('Education deleted successfully.');
      
      },
      error: (err) => {
        console.error(err);
        // rollback
        this.educations = backup;
        this.apply();
        this.deleting = false;
        this.cancelDelete();
        alert('Delete failed. Please try again.');
      }
    });
  }
  
  
  
  
  
    private afterDeleteSuccess() {
      this.deleting = false;
      this.cancelDelete();
      this.apply();
      this.toast('Education deleted successfully.');
    }
  
    private afterDeleteFail() {
      this.deleting = false;
      this.cancelDelete();
      alert('Delete failed. Please try again.');
    }
  
    // ===== toast helper (opsiyonel) =====
    private toastTimer?: any;
    private toast(msg: string) {
      this.toastMsg = msg;
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => (this.toastMsg = ''), 2500);
    }
  
    // -------- eski stub (artık confirm açıyoruz)
    onDelete(u: EducationDto) {
      this.openDelete(u);
    }
  }
  