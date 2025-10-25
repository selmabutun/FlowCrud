import { Component, OnInit } from '@angular/core';
import { AllService } from '../../service/all.service';
import { UserDto } from '../../model/model';

type SortKey = 'username' | 'email';
type SortDir = 'asc' | 'desc';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  // ===== data =====
  users: UserDto[] = [];
  view: UserDto[] = [];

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
  editingUser: UserDto | null = null;

  // ===== DELETE MODAL STATE =====
  showDeleteConfirm = false;
  deleting = false;
  userToDelete?: UserDto | null;
  toastMsg = ''; // (opsiyonel) başarı mesajı

  constructor(private allService: AllService) {}

  ngOnInit(): void {
    this.getAllUsers();
  }

  // -------- data load
  getAllUsers(): void {
    this.loading = true;
    this.error = undefined;

    this.allService.getAllUsers().subscribe({
      next: (users) => {
        this.users = users ?? [];
        this.apply();
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Users could not be loaded.';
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
  trackById = (_: number, u: UserDto) => (u as any).id ?? `${u.username}-${u.email}`;

  // -------- pipeline: filter -> sort -> paginate
  private apply() {
    const filtered = this.users.filter(u => {
      const name = (u.username ?? '').toLowerCase();
      const mail = (u.email ?? '').toLowerCase();
      return !this.query || name.includes(this.query) || mail.includes(this.query);
    });

    filtered.sort((a, b) => {
      const va = (this.sortKey === 'username' ? (a.username ?? '') : (a.email ?? '')).toLowerCase();
      const vb = (this.sortKey === 'username' ? (b.username ?? '') : (b.email ?? '')).toLowerCase();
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
  onUpdate(u: UserDto) {
    this.editingUser = JSON.parse(JSON.stringify(u));
    this.showModal = true;
    setTimeout(() => document.getElementById('usernameInput')?.focus(), 0);
  }

  cancelUpdate() {
    this.showModal = false;
    this.editingUser = null;
    this.saving = false;
  }

  saveUpdate() {
    if (!this.editingUser) return;
    this.saving = true;

    this.allService.updateUser(this.editingUser).subscribe({
      next: (updated) => {
        // listedeki kaydı güncelle
        const idKey = (updated as any).id;
        let ix = -1;
        if (idKey != null) ix = this.users.findIndex(x => (x as any).id === idKey);
        if (ix === -1) ix = this.users.findIndex(x => x.email === updated.email);
        if (ix > -1) this.users[ix] = updated;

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
  openDelete(u: UserDto) {
    this.userToDelete = u;
    this.showDeleteConfirm = true;
  }

  cancelDelete() {
    this.showDeleteConfirm = false;
    this.userToDelete = null;
  }

confirmDelete() {
  if (!this.userToDelete) return;
  this.deleting = true;
console.log(this.userToDelete);
  const guid = (this.userToDelete as any).uid ?? (this.userToDelete as any).uId ?? (this.userToDelete as any).uId;
  if (!guid) {
    this.deleting = false;
    alert('User GUID is missing.');
    return;
  }

  // Optimistic UI: önce listeden çıkar, hata olursa geri al
  const backup = [...this.users];
  this.users = this.users.filter(x =>
    ((x as any).guid ?? (x as any).Guid ?? (x as any).uId) !== guid
  );
  this.apply();

  this.allService.deleteUser(guid).subscribe({
    next: (deletedUser) => {
      this.deleting = false;
      this.cancelDelete();
      this.toast('User deleted successfully.');
      // deletedUser dönerse ek işlem yapabilirsin
    },
    error: (err) => {
      console.error(err);
      // rollback
      this.users = backup;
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
    this.toast('User deleted successfully.');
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
  onDelete(u: UserDto) {
    this.openDelete(u);
  }
}
