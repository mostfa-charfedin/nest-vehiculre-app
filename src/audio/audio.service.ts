import { Injectable } from '@nestjs/common';
import { AudioRepository } from './audio-repository/audio-repository';

@Injectable()
export class AudioService {
  constructor(private readonly audioRepository: AudioRepository) {}

  jouerMusique(song?: string): string {
    return this.audioRepository.playMusic(song);
  }

  arreterMusique(): string {
    return this.audioRepository.stopMusic();
  }

  obtenirStatut(): string {
    return this.audioRepository.getStatus();
  }
}
