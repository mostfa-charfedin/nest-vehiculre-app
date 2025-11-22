import { Controller, Get, Post } from '@nestjs/common';
import { PhareService } from './phare.service';

@Controller('phare')
export class PhareController {
  constructor(private readonly phareService: PhareService) {}

  @Post('allumer')
  allumer() {
    return this.phareService.allumerPhares();
  }

  @Post('eteindre')
  eteindre() {
    return this.phareService.eteindrePhares();
  }

  @Get('statut')
  statut() {
    return this.phareService.obtenirStatut();
  }
}
