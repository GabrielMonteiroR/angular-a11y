import { Component, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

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
    filter((event): event is NavigationEnd => event instanceof NavigationEnd)
  ).subscribe(() => {
    // Não precisamos mais do titleService.setTitle aqui!
    // O Angular já mudou o título baseado na rota.
    this.changeFocusToContent();
  });
}


  private changeFocusToContent() {
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
      mainContent.focus();
    }
  }

}
