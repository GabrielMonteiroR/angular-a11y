import { Component, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-a11y');

  //Injeção de dependências
  private router = inject(Router);
  private titleService = inject(Title);

  constructor() {
    this.configRouteAccessibility();
  }

  private configRouteAccessibility() {
    this.router.events.pipe(
      //filtra apenas eventos de navegação concluída
    ).subscribe(() => {
      // 1. Atualiza o Título da Aba (Crucial para saberem onde estão)
      // Em um app real, você pegaria o título da rota ativa
      this.titleService.setTitle(`A11Y ${this.getRandomTitle()}`);

      // 2. Move o foco para o container principal
      this.changeFocusToContent();
  });
}

  private changeFocusToContent() {
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
      mainContent.focus();
    }
  }

  private getRandomTitle(): string {
    const pages = ['Home', 'About', 'Contact', 'Services', 'Products'];
    return pages[Math.floor(Math.random() * pages.length)];
  }
}
