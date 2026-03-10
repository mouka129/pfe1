import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent {
  students = [
    { id: 'ISGI2025-001', fullName: 'Ahmed Ben Ali', email: 'ahmed.benali@isgi.tn', spec: 'Logistique', score: 85, status: 'Actif' },
    { id: 'ISGI2025-002', fullName: 'Fatma Trabelsi', email: 'fatma.trabelsi@isgi.tn', spec: 'Transport', score: 78, status: 'Actif' },
    { id: 'ISGI2025-003', fullName: 'Mohamed Karray', email: 'mohamed.karray@isgi.tn', spec: 'Supply Chain', score: 91, status: 'Actif' },
    { id: 'ISGI2025-004', fullName: 'Sarra Zidi', email: 'sarra.zidi@isgi.tn', spec: 'Logistique', score: 67, status: 'Actif' },
    { id: 'ISGI2025-005', fullName: 'Anis Ben Slimane', email: 'anis.slimane@isgi.tn', spec: 'Transport', score: 72, status: 'Actif' },
    { id: 'ISGI2025-006', fullName: 'Hela Gharsalli', email: 'hela.gharsalli@isgi.tn', spec: 'Commerce Int.', score: 80, status: 'Inactif' },
    { id: 'ISGI2025-007', fullName: 'Mohamed Amri', email: 'mohamed.amri@isgi.tn', spec: 'Logistique', score: 59, status: 'Actif' },
    { id: 'ISGI2025-008', fullName: 'Lina Sellami', email: 'lina.sellami@isgi.tn', spec: 'Supply Chain', score: 88, status: 'Actif' },
    { id: 'ISGI2025-009', fullName: 'Walid Jaziri', email: 'walid.jaziri@isgi.tn', spec: 'Transport', score: 90, status: 'Actif' },
    { id: 'ISGI2025-010', fullName: 'Meriem Fersi', email: 'meriem.fersi@isgi.tn', spec: 'Commerce Int.', score: 74, status: 'Actif' },
    { id: 'ISGI2025-011', fullName: 'Rami Kchaou', email: 'rami.kchaou@isgi.tn', spec: 'Logistique', score: 82, status: 'Actif' },
    { id: 'ISGI2025-012', fullName: 'Nesrine Hajri', email: 'nesrine.hajri@isgi.tn', spec: 'Transport', score: 69, status: 'Actif' }
  ];

  searchTerm = '';

  get filteredStudents() {
    const term = this.searchTerm.toLowerCase();
    return this.students.filter(s =>
      s.id.toLowerCase().includes(term) ||
      s.fullName.toLowerCase().includes(term) ||
      s.spec.toLowerCase().includes(term)
    );
  }
}
