import { Injectable } from '@nestjs/common';
import { MoteurRepository } from './moteur-repository/moteur-repository';

@Injectable()
export class MoteurService {
  constructor(private readonly moteurRepository: MoteurRepository) {}

  demarrerMoteur(): string {
    return this.moteurRepository.start();
  }

  obtenirStatut(): string {
    return this.moteurRepository.getStatus();
  }

  arreterMoteur(): string {
    return this.moteurRepository.stop();
  }
}
