bra o navegador e ative um leitor de tela (ou apenas observe o contorno de foco se tiver CSS para :focus).
Pode ser testar ativando o narrador do windows.

notifyScreenReader esta no homecomponent
polite: O leitor de tela espera terminar de falar o que está lendo no momento para depois anunciar sua mensagem. É o mais comum.

assertive: O leitor interrompe o que estiver falando imediatamente para anunciar. Use apenas para erros críticos ou alertas de segurança.

#### Aria-Live: O "Vigia" do HTML
Às vezes, você não quer disparar um anúncio via TypeScript, mas sim que um pedaço do seu HTML seja "vigiado". Sempre que o texto dentro desse elemento mudar, o narrador falará.
