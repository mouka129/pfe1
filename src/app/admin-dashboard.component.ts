import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent {
  stats = [
    { label: 'Étudiants inscrits', value: 247 },
    { label: 'Entreprises partenaires', value: 38 },
    { label: 'Formations actives', value: 24 },
    { label: 'Taux de matching', value: '73%' }
  ];

  distribution = [
    { label: 'Logistique', value: 40, color: '#1a1a2e' },
    { label: 'Transport', value: 30, color: '#e07800' },
    { label: 'Supply Chain', value: 20, color: '#4a8cff' },
    { label: 'Commerce Int.', value: 10, color: '#2e7d32' }
  ];

  registrations = [
    { month: 'Jan', count: 5 },
    { month: 'Feb', count: 10 },
    { month: 'Mar', count: 15 },
    { month: 'Apr', count: 20 },
    { month: 'May', count: 25 },
    { month: 'Jun', count: 30 },
    { month: 'Jul', count: 35 },
    { month: 'Aug', count: 40 },
    { month: 'Sep', count: 45 },
    { month: 'Oct', count: 50 },
    { month: 'Nov', count: 55 },
    { month: 'Dec', count: 60 }
  ];

  recentStudents = [
    { name: 'Ahmed Ben Ali', id: 'ISGI2025-042', spec: 'Logistique', score: 85 },
    { name: 'Fatma Trabelsi', id: 'ISGI2025-043', spec: 'Transport', score: 78 },
    { name: 'Mohamed Karray', id: 'ISGI2025-044', spec: 'Supply Chain', score: 91 }
  ];
}
