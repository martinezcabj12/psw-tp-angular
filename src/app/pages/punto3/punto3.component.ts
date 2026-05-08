import { Component, computed, signal } from '@angular/core';
import { CardMemory } from '../../interfaces/cardMemory.interface';

@Component({
  templateUrl: './punto3.component.html',
  styles: `
    .card-inner {
      transition: transform 0.6s;
      transform-style: preserve-3d;
    }
    .is-flipped .card-inner {
      transform: rotateY(180deg);
    }
  `,
})
export class Punto3PageComponent {
  cards = signal<CardMemory[]>([]);
  selectCard = signal<CardMemory[]>([]);
  attempts = signal<number>(10);

  onCardClick(card: CardMemory) {
    if (card.isFlipped || card.isMatched || this.selectCard().length >= 2) return;
    this.cards.update((prevCards) =>
      prevCards.map((c) => (c.id === card.id ? { ...c, isFlipped: true } : c)),
    );
    this.selectCard.update((selected) => [...selected, card]);
  }

  verificarIntento() {
    const seleccionadas = this.selectCard();
    if (seleccionadas.length !== 2) return;
    const [carta1, carta2] = seleccionadas;

    if (carta1.value === carta2.value) {
      this.cards.update((prev) =>
        prev.map((c) => (c.value === carta1.value ? { ...c, isMatched: true } : c)),
      );
      this.selectCard.set([]);
    } else {
      setTimeout(() => {
        this.cards.update((prev) =>
          prev.map((c) =>
            c.id === carta1.id || c.id === carta2.id ? { ...c, isFlipped: false } : c,
          ),
        );
        this.selectCard.set([]);
        this.attempts.update((v) => v - 1);
      }, 1000);
    }
  }

  isGameWon = computed(() => {
    const currentCards = this.cards();
    if (currentCards.length === 0) return false;
    // Si todas las cartas están emparejadas, ¡ganaste!
    return currentCards.every((card) => card.isMatched);
  });

  isGameOver = computed(() => {
    return this.attempts() <= 0 && !this.isGameWon();
  });

  inicializarTablero() {
    const iconos = ['🌸', '⚙️', '🌟', '🍎', '🐱', '🚀'];
    let mazo: CardMemory[] = [...iconos, ...iconos].map((val, index) => ({
      id: index,
      value: val,
      isFlipped: false,
      isMatched: false,
    }));

    for (let i = mazo.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mazo[i], mazo[j]] = [mazo[j], mazo[i]];
    }

    this.cards.set(mazo);
    this.attempts.set(10);
  }
}
