import { Injectable } from '@nestjs/common';

@Injectable()
export class GenerateurRepository {
  private powerLevel = 0;

  generatePower(): string {
    this.powerLevel = 100;
    return `Électricité générée: ${this.powerLevel}% de puissance`;
  }

  getPowerLevel(): number {
    return this.powerLevel;
  }

  stopGeneration(): string {
    this.powerLevel = 0;
    return "Génération d'électricité arrêtée";
  }
}
