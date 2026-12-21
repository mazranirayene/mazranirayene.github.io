import { Component, HostListener, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  HARD_SKILLS,
  PROFILE,
  PROJECTS,
  ProjectItem,
  REFERENCES,
  SERVICES,
  TIMELINE,
} from './data/portfolio.data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly profile = PROFILE;
  readonly hardSkills = HARD_SKILLS;
  readonly services = SERVICES;
  readonly projects = PROJECTS;
  readonly timeline = TIMELINE;
  readonly references = REFERENCES;
  readonly currentYear = new Date().getFullYear();

  readonly mobileMenuOpen = signal(false);
  readonly activeSkillFilter = signal<'all' | 'frontend' | 'backend' | 'database' | 'other'>('all');
  readonly selectedProject = signal<ProjectItem | null>(null);
  readonly activeScreenshotIndex = signal(0);

  readonly contactForm = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };
  readonly formSubmitted = signal(false);
  readonly formError = signal('');

  readonly filteredSkills = computed(() => {
    const filter = this.activeSkillFilter();
    if (filter === 'all') {
      return this.hardSkills;
    }
    return this.hardSkills.filter((skill) => skill.category === filter);
  });

  readonly activeScreenshot = computed(() => {
    const project = this.selectedProject();
    if (!project || project.screenshots.length === 0) {
      return null;
    }
    const idx = Math.min(this.activeScreenshotIndex(), project.screenshots.length - 1);
    return project.screenshots[idx];
  });

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  setSkillFilter(filter: 'all' | 'frontend' | 'backend' | 'database' | 'other'): void {
    this.activeSkillFilter.set(filter);
  }

  openProjectModal(project: ProjectItem): void {
    this.selectedProject.set(project);
    this.activeScreenshotIndex.set(0);
    document.body.style.overflow = 'hidden';
  }

  closeProjectModal(): void {
    this.selectedProject.set(null);
    document.body.style.overflow = '';
  }

  selectScreenshot(index: number): void {
    this.activeScreenshotIndex.set(index);
  }

  prevScreenshot(): void {
    const project = this.selectedProject();
    if (!project) return;
    const len = project.screenshots.length;
    this.activeScreenshotIndex.update((i) => (i - 1 + len) % len);
  }

  nextScreenshot(): void {
    const project = this.selectedProject();
    if (!project) return;
    const len = project.screenshots.length;
    this.activeScreenshotIndex.update((i) => (i + 1) % len);
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.selectedProject()) {
      this.closeProjectModal();
    }
  }

  submitContact(): void {
    const { name, email, subject, message } = this.contactForm;
    if (!name.trim() || !email.trim() || !message.trim()) {
      this.formError.set('Please fill in your name, email, and message.');
      return;
    }
    this.formError.set('');
    this.formSubmitted.set(true);

    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name.trim()}`);
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${this.profile.email}?subject=${mailSubject}&body=${mailBody}`;
  }

  resetContactStatus(): void {
    this.formSubmitted.set(false);
    this.formError.set('');
  }
}
