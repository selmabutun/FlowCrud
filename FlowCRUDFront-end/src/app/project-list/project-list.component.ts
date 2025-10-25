import { Component, OnInit } from '@angular/core';
import { AllService } from '../../service/all.service';
import { ProjectDto } from '../../model/model';

type SortKey = 'projectname' | 'projectgroup' | 'projectusers';
type SortDir = 'asc' | 'desc';

@Component({
  selector: 'app-project-list',
  templateUrl: './project-list.component.html',
  styleUrls: ['./project-list.component.css']
})
export class ProjectListComponent implements OnInit {
  // ===== data =====
  projects: ProjectDto[] = [];
  view: ProjectDto[] = [];

// ===== ui state =====
    loading = false;
    error?: string;
  

  // ===== filters / sort =====
  query = '';
  sortKey: SortKey = 'projectname';
  sortDir: SortDir = 'asc';

  // ===== paging =====
  page = 1;
  pageSize = 8;
  total = 0;
  totalPages = 1;

  // ===== UPDATE MODAL STATE =====
  showModal = false;
  saving = false;
  editingProject: ProjectDto | null = null;

  // ===== DELETE MODAL STATE =====
  showDeleteConfirm = false;
  deleting = false;
  projectToDelete?: ProjectDto | null;
  toastMsg = ''; // (opsiyonel) başarı mesajı

  constructor(private allService: AllService) {}

  ngOnInit(): void {
    this.getAllProjects();
  }

  // -------- data load
  getAllProjects(): void {
    this.loading = true;
    this.error = undefined;

    this.allService.getAllProject().subscribe({
     next: (projects) => {
  this.projects = (projects ?? []).map((p: any) => ({
    ...p,
    projectname:  p.projectname  ?? p.projectName  ?? p.name       ?? '',
    projectgroup: p.projectgroup ?? p.projectGroup ?? p.group      ?? '',
    projectusers: p.projectusers ?? p.projectUsers ?? p.users ??
                  (p.memberCount != null ? String(p.memberCount) : ''),

    id:   p.id   ?? p.Id   ?? p.uid ?? p.uId ?? p.guid ?? p.Guid ?? undefined,
    guid: p.guid ?? p.Guid ?? p.uid ?? p.uId ?? p.id   ?? p.Id   ?? undefined,
  }));
  this.page = 1;
  this.apply();
  this.loading = false;
},
      error: (err) => {
        console.error(err);
        this.error = 'Projects could not be loaded.';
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
  trackById = (_: number, u: ProjectDto) => (u as any).id ?? `${u.projectname}-${u.projectgroup}-${u.projectusers}`;

  // -------- pipeline: filter -> sort -> paginate
  private apply() {
      const filtered = this.projects.filter(u => {
          if ((u as any).status !== 1) return false;
        const projectname = (u.projectname ?? '').toLowerCase();
        const projectgroup = (u.projectgroup ?? '').toLowerCase();
        const projectusers = (u.projectusers ?? '').toLowerCase();
        return !this.query || projectname.includes(this.query) || projectgroup.includes(this.query) || projectusers.includes(this.query);
      });
  
      filtered.sort((a, b) => {
        const va = (this.sortKey === 'projectname' ? (a.projectname ?? '') : (a.projectgroup ?? '')).toLowerCase();
        const vb = (this.sortKey === 'projectusers' ? (b.projectusers ?? '') : (b.projectgroup ?? '')).toLowerCase();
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
  onUpdate(u: ProjectDto) {
    this.editingProject = JSON.parse(JSON.stringify(u));
    this.showModal = true;
    setTimeout(() => document.getElementById('projectnameInput')?.focus(), 0);
  }

  cancelUpdate() {
    this.showModal = false;
    this.editingProject= null;
    this.saving = false;
  }

  saveUpdate() {
    if (!this.editingProject) return;
    this.saving = true;

    this.allService.updateProject(this.editingProject).subscribe({
      next: (updated) => {
        // listedeki kaydı güncelle
        const idKey = (updated as any).id;
        let ix = -1;
        if (idKey != null) ix = this.projects.findIndex(x => (x as any).id === idKey);
        if (ix === -1) ix = this.projects.findIndex(x => x.projectname === updated.projectname);
        if (ix > -1) this.projects[ix] = updated;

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
  openDelete(u: ProjectDto) {
    this.projectToDelete = u;
    this.showDeleteConfirm = true;
  }

  cancelDelete() {
    this.showDeleteConfirm = false;
    this.projectToDelete = null;
  }

confirmDelete() {
  if (!this.projectToDelete) return;
  this.deleting = true;
console.log(this.projectToDelete);
  const guid = (this.projectToDelete as any).uid ?? (this.projectToDelete as any).uId ?? (this.projectToDelete as any).uId;
  if (!guid) {
    this.deleting = false;
    alert('Project GUID is missing.');
    return;
  }

  // Optimistic UI: önce listeden çıkar, hata olursa geri al
  const backup = [...this.projects];
  this.projects = this.projects.filter(x =>
    ((x as any).guid ?? (x as any).Guid ?? (x as any).uId) !== guid
  );
  this.apply();

  this.allService.deleteProject(guid).subscribe({
    next: (deletedProject) => {
      this.deleting = false;
      this.cancelDelete();
      this.toast('Project deleted successfully.');
      // deletedUser dönerse ek işlem yapabilirsin
    },
    error: (err) => {
      console.error(err);
      // rollback
      this.projects = backup;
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
    this.toast('Project deleted successfully.');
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
  onDelete(u: ProjectDto) {
    this.openDelete(u);
  }
}
