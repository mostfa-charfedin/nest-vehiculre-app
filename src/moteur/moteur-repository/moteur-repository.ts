import { Injectable } from '@nestjs/common';

@Injectable()
export class MoteurRepository {
  private isRunning = false;

  start(): string {
    this.isRunning = true;
    return 'Moteur démarré';
  }

  getStatus(): string {
    return this.isRunning ? 'Moteur en marche' : 'Moteur arrêté';
  }

  stop(): string {
    this.isRunning = false;
    return 'Moteur arrêté';
  }
}
