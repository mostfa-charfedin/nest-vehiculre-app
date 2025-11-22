import { Controller, Get, Post } from '@nestjs/common';
import { VehiculeService } from './vehicule.service';

@Controller('vehicule')
export class VehiculeController {
  constructor(private readonly vehiculeService: VehiculeService) {}

  @Post('demarrer')
  async demarrer() {
    return await this.vehiculeService.demarrerVehicule();
  }

  @Post('arreter')
  arreter(): any {
    return this.vehiculeService.arreterVehicule();
  }

  @Get('statut')
  statut(): any {
    return this.vehiculeService.obtenirStatutComplet();
  }

  @Get('operer')
  operer() {
    return this.vehiculeService.operate();
  }
}
