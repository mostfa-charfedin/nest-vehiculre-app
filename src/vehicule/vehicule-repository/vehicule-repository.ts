import { Injectable } from '@nestjs/common';

@Injectable()
export class VehiculeRepository {
  operate(): string {
    return 'Opération du véhicule orchestrée';
  }

  getVehicleStatus(): any {
    return {
      message: 'Statut complet du véhicule',
      timestamp: new Date().toISOString(),
    };
  }
}
