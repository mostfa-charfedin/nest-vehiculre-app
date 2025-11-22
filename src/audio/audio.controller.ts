import { Controller, Get, Post, Body } from '@nestjs/common';
import { AudioService } from './audio.service';

@Controller('audio')
export class AudioController {
  constructor(private readonly audioService: AudioService) {}

  @Post('jouer')
  jouer(@Body('chanson') chanson?: string) {
    return this.audioService.jouerMusique(chanson);
  }

  @Post('arreter')
  arreter() {
    return this.audioService.arreterMusique();
  }

  @Get('statut')
  statut() {
    return this.audioService.obtenirStatut();
  }
}
