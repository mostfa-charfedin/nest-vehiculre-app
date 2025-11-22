import { Injectable } from '@nestjs/common';
import { MoteurService } from '../moteur/moteur.service';
import { GenerateurService } from '../generateur/generateur.service';
import { PhareService } from '../phare/phare.service';
import { AudioService } from '../audio/audio.service';
import { VehiculeRepository } from './vehicule-repository/vehicule-repository';

@Injectable()
export class VehiculeService {
  constructor(
    private readonly moteurService: MoteurService,
    private readonly generateurService: GenerateurService,
    private readonly phareService: PhareService,
    private readonly audioService: AudioService,
    private readonly vehiculeRepository: VehiculeRepository,
  ) {}

  async demarrerVehicule(): Promise<any> {
    const steps = [];

    // 1. Démarrer le moteur
    steps.push(this.moteurService.demarrerMoteur());
    // 2. Générer de l'électricité
    steps.push(this.generateurService.genererElectricite());

    // 3. Allumer les phares
    steps.push(this.phareService.allumerPhares());

    // 4. Démarrer l'audio
    steps.push(this.audioService.jouerMusique('Radio véhicule'));

    return {
      message: 'Véhicule démarré avec succès',
      steps: steps,
      status: this.obtenirStatutComplet(),
    };
  }

  arreterVehicule(): any {
    const steps = [];

    // Arrêter dans l'ordre inverse
    steps.push(this.audioService.arreterMusique());
    steps.push(this.phareService.eteindrePhares());
    steps.push(this.generateurService.arreterGeneration());
    steps.push(this.moteurService.arreterMoteur());

    return {
      message: 'Véhicule arrêté avec succès',
      steps: steps,
    };
  }

  obtenirStatutComplet(): any {
    return {
      moteur: this.moteurService.obtenirStatut(),
      generateur: {
        puissance: this.generateurService.obtenirNiveauPuissance(),
      },
      phares: this.phareService.obtenirStatut(),
      audio: this.audioService.obtenirStatut(),
      timestamp: new Date().toISOString(),
    };
  }

  operate(): string {
    return this.vehiculeRepository.operate();
  }
}
