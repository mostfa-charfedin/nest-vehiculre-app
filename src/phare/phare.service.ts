import { Injectable } from '@nestjs/common';
import { PhareRepository } from './phare-repository/phare-repository';

@Injectable()
export class PhareService {
  constructor(private readonly phareRepository: PhareRepository) {}

  allumerPhares(): string {
    return this.phareRepository.turnOn();
  }

  eteindrePhares(): string {
    return this.phareRepository.turnOff();
  }

  obtenirStatut(): string {
    return this.phareRepository.getStatus();
  }
}
