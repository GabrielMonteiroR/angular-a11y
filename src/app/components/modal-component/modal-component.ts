import { Component, HostListener, output } from '@angular/core';
import { A11yModule } from '@angular/cdk/a11y';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [A11yModule],
  template: `
   <div class="overlay" (click)="close.emit()">
      <div class="modal-content" 
           role="dialog" 
           aria-modal="true" 
           aria-labelledby="modal-title"
           cdkTrapFocus 
           [cdkTrapFocusAutoCapture]="true"
           (click)="$event.stopPropagation()">
        
        <h2 id="modal-title">Confirmar Exclusão</h2>
        <p>Tem certeza que deseja deletar este item?</p>

        <div class="actions">
          <button (click)="close.emit()">Cancelar</button>
          <button class="danger" (click)="confirm()">Sim, Deletar</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .overlay {
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center;
    }
    .modal-content {
      background: white; padding: 20px; border-radius: 8px; color: black;
      outline: none; /* O contorno de foco aparecerá via CDK */
    }
    .danger { background: #ff4444; color: white; border: none; padding: 8px 16px; cursor: pointer; }
  `]
})

//O que torna este Modal acessível? 

    // role="dialog" e aria-modal="true": Avisam ao Narrador: "Pare de ler o fundo, agora você está em uma janela de interação".

    // aria-labelledby="modal-title": Assim que o modal abre, o Narrador lê o título automaticamente. Sem isso, o usuário entra no modal e ouve apenas "Botão", sem contexto.

    // cdkTrapFocus: Se o usuário apertar Tab no último botão ("Deletar"), o foco voltará para o primeiro ("Cancelar"), nunca saindo para o fundo escuro.

    // Escape Key (Extra): Um modal acessível deve fechar ao apertar a tecla Esc.

export class ModalComponent {
  close = output<void>();

  // ESCUTA A TECLA ESC
  @HostListener('document:keydown.escape')
  onKeydownHandler() {
    this.close.emit();
  }

  confirm() {
    alert('Item deletado!');
    this.close.emit();
  }
}