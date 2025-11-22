import { Injectable } from '@nestjs/common';

@Injectable()
export class AudioRepository {
  private isPlaying = false;
  private currentSong = '';

  playMusic(song?: string): string {
    this.isPlaying = true;
    this.currentSong = song || 'Musique par défaut';
    return `Lecture audio: ${this.currentSong}`;
  }

  stopMusic(): string {
    this.isPlaying = false;
    const stoppedSong = this.currentSong;
    this.currentSong = '';
    return `Audio arrêté: ${stoppedSong}`;
  }

  getStatus(): string {
    return this.isPlaying
      ? `En cours de lecture: ${this.currentSong}`
      : 'Audio arrêté';
  }
}
