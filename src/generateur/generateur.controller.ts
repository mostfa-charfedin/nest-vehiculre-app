import { Controller, Get, Post } from '@nestjs/common';
import { GenerateurService } from './generateur.service';

@Controller('generateur')
export class GenerateurController {
  constructor(private readonly generateurService: GenerateurService) {}

  @Post('generer')
  generer() {
    return this.generateurService.genererElectricite();
  }

  @Get('puissance')
  puissance() {
    return { puissance: this.generateurService.obtenirNiveauPuissance() };
  }

  @Post('arreter')
  arreter() {
    return this.generateurService.arreterGeneration();
  }
}
