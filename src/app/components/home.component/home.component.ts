import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Component, inject, signal } from '@angular/core';
import { ModalComponent } from "../modal-component/modal-component";

@Component({
  selector: 'app-home-component',
  imports: [ModalComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {

  isModalOpen = signal(false);

  // 1. Transforme em signal
protected statusSignal = signal('Sistema operacional funcionando normalmente.');

updateStatus(newStatus: string) {
  // 2. Atualize usando .set()
  this.statusSignal.set(newStatus);
}

  lastFocusedElement: HTMLElement | null = null;


  private announcer = inject(LiveAnnouncer);

  openModal(triggerElement: any) {
    // 1. Guarda o botão que foi clicado
    this.lastFocusedElement = triggerElement;
    // 2. Abre o modal
    this.isModalOpen.set(true);
  }

  closeModal() {
    // 1. Fecha o modal
    this.isModalOpen.set(false);
    // 2. Devolve o foco para o botão original após o Angular remover o modal do DOM
    setTimeout(() => {
      this.lastFocusedElement?.focus();
    }, 0);
  }



  notifyScreenReader(message: string) {
    this.announcer.announce(message, 'polite');
  };

}
