// Contrato compartido de los íconos animados Pyon
// Sin dependencias: lo importan tanto los componentes Astro como islas React.

export type PyonIconAnimation = 'draw' | 'pulse' | 'bounce' | 'spin' | 'wiggle';

// inView: se anima al entrar en pantalla (lo observa PyonRevealModule)
// hover: visible siempre; se redibuja al pasar el cursor por el icono o su contenedor
// loop: se repite siempre
// periodic: visible la mayor parte del tiempo; activa la animacion cada 6s
// mount: se ejecuta una vez al montar el icono (islas React)
export type PyonIconTrigger = 'inView' | 'hover' | 'loop' | 'periodic' | 'mount';

export interface PyonIconData {
  body: string;
  viewBox: string;
}

export interface PyonAnimatedIconProps {
  name: string;
  animation?: PyonIconAnimation;
  trigger?: PyonIconTrigger;
  strokeWidth?: number;
  label?: string;
  delay?: number;
  class?: string;
}
