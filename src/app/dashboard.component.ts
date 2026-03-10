import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  studentName = 'Étudiant';
  activeMenu = 'dashboard';
  searchQuery = '';


  // formation state
  ongoingFormations = [
    { title: 'Gestion de la chaîne logistique', code: 'LOG301', credits: 55, hours: '48h', progress: 75 },
    { title: 'Transport International', code: 'TI302', credits: 5, hours: '36h', progress: 60 },
    { title: 'Gestion des stocks et approvisionnements', code: 'GSA303', credits: 4, hours: '32h', progress: 90 },
    { title: 'Planification des transports', code: 'PT304', credits: 3, hours: '24h', progress: 40 },
    { title: 'Qualité & sécurité logistique', code: 'QS305', credits: 2, hours: '16h', progress: 20 }
  ];
  completedCount = 4;

  recommendedFormations = [
    {
      title: 'SAP ERP – Module MM',
      provider: 'SAP Learning Hub',
      duration: '4 semaines',
      priority: 'haute',
      note: 'Compétence requise par 85% des entreprises matchées'
    },
    {
      title: 'Power BI pour la logistique',
      provider: 'Coursera',
      duration: '3 semaines',
      priority: 'haute',
      note: 'Gap identifié dans Data Analytics'
    },
    {
      title: 'Lean Six Sigma – Green Belt',
      provider: 'edX',
      duration: '6 semaines',
      priority: 'moyenne',
      note: 'Amélioration continue dans la supply chain'
    },
    {
      title: 'Commerce international avancé',
      provider: 'ISGI',
      duration: 'Semestre 6',
      priority: 'moyenne',
      note: 'Pré-requis pour spécialisation TI'
    },
    {
      title: 'Management interculturel',
      provider: 'OpenClassrooms',
      duration: '2 semaines',
      priority: 'optionnelle',
      note: 'Soft skill valorisée à l’International'
    }
  ];

  stats = [
    { label: 'Score CV',              value: 0, icon: '⭐' },
    { label: 'Entreprises matchées',  value: 0, icon: '🏢' },
    { label: 'Formations suggérées',  value: 0, icon: '📖' },
    { label: 'Gaps identifiés',       value: 0, icon: '📈' },
  ];

  companies = [
    {
      name: 'Sotrapil',
      location: 'Sfax',
      sector: 'Transport pétrolier',
      match: 92,
      description: 'Leader tunisien du transport de produits pétroliers par pipeline.',
      tags: ['Logistique', 'Transport', 'SAP'],
      size: '500+'
    },
    {
      name: 'CTN',
      location: 'Tunis',
      sector: 'Transport maritime',
      match: 87,
      description: 'Compagnie nationale de navigation maritime.',
      tags: ['Maritime', 'SupplyChain', 'Commerce international'],
      size: '1000+'
    },
  ];

  skills = [
    { name: 'SAP ERP',               current: 30, required: 80 },
    { name: 'Gestion des stocks',    current: 55, required: 90 },
    { name: 'Anglais professionnel', current: 60, required: 85 },
  ];

  // competence page data
  acquiredSkills = [
    { name: 'Gestion de la chaîne logistique', level: 85 },
    { name: 'Transport international', level: 78 },
    { name: "Gestion d'entrepôt", level: 72 },
    { name: 'Incoterms 2020', level: 90 },
    { name: 'Anglais professionnel', level: 80 },
    { name: 'SAP ERP', level: 65 },
    { name: 'Planification des transports', level: 75 },
    { name: 'Gestion des stocks', level: 68 }
  ];

  missingSkills = [
    {
      title: 'SAP ERP (MM/WM)',
      provider: 'Formation SAP Learning Hub',
      duration: '4 semaines',
      priority: 'haute'
    },
    {
      title: 'Data Analytics & Power BI',
      provider: 'Cours Coursera – Data Analytics for Logistics',
      duration: '3 semaines',
      priority: 'haute'
    },
    {
      title: 'Lean Six Sigma Green Belt',
      provider: 'edX',
      duration: '6 semaines',
      priority: 'moyenne'
    },
    {
      title: 'Commerce international avancé',
      provider: 'ISGI',
      duration: 'Semestre 6',
      priority: 'moyenne'
    },
    {
      title: 'Management interculturel',
      provider: 'OpenClassrooms',
      duration: '2 semaines',
      priority: 'optionnelle'
    },
    {
      title: 'Power BI avancé',
      provider: 'Coursera',
      duration: '3 semaines',
      priority: 'optionnelle'
    }
  ];

  get acquiredCount() { return this.acquiredSkills.length; }
  get missingCount() { return this.missingSkills.length; }
  get averageLevel() {
    if (!this.acquiredSkills.length) return 0;
    const sum = this.acquiredSkills.reduce((a,c)=>a+c.level,0);
    return Math.round(sum / this.acquiredSkills.length);
  }

  constructor(private router: Router) {}

  filteredCompanies() {
    const q = this.searchQuery.toLowerCase().trim();
    if (!q) {
      return this.companies;
    }
    return this.companies.filter(c => c.name.toLowerCase().includes(q) || c.sector.toLowerCase().includes(q) || c.tags.some(t => t.toLowerCase().includes(q)));
  }

  logout() {
    this.router.navigate(['/']);
  }

  setMenu(menu: string) {
    this.activeMenu = menu;
  }

  goToCvAts() {
    this.setMenu('cv');
    this.router.navigate(['/cv-ats']);
  }
}
