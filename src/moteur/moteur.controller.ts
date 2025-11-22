import { Controller, Get, Post } from '@nestjs/common';
import { MoteurService } from './moteur.service';

@Controller('moteur')
export class MoteurController {
  constructor(private readonly moteurService: MoteurService) {}

  @Post('demarrer')
  demarrer() {
    return this.moteurService.demarrerMoteur();
  }

  @Get('statut')
  statut() {
    return this.moteurService.obtenirStatut();
  }

  @Post('arreter')
  arreter() {
    return this.moteurService.arreterMoteur();
  }
}
