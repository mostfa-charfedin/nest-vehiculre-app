import { Injectable } from '@nestjs/common';
import { GenerateurRepository } from './generateur-repository/generateur-repository';

@Injectable()
export class GenerateurService {
  constructor(private readonly generateurRepository: GenerateurRepository) {}

  genererElectricite(): string {
    return this.generateurRepository.generatePower();
  }

  obtenirNiveauPuissance(): number {
    return this.generateurRepository.getPowerLevel();
  }

  arreterGeneration(): string {
    return this.generateurRepository.stopGeneration();
  }
}
