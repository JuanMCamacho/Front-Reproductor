export class Track {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly artist: string,
    public readonly album: string,
    public readonly duration: number,
    public readonly imageUrl: string,
    public readonly previewUrl?: string,
    public readonly spotifyUrl?: string
  ) {
    this.validate();
  }

  private validate(): void {
    if (!this.id || this.id.trim() === '') {
      throw new Error('Track ID is required');
    }
    if (!this.name || this.name.trim() === '') {
      throw new Error('Track name is required');
    }
    if (this.duration <= 0) {
      throw new Error('Track duration must be positive');
    }
  }

  hasPreview(): boolean {
    return !!this.previewUrl;
  }

  getFormattedDuration(): string {
    const totalSeconds = Math.floor(this.duration / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
}
