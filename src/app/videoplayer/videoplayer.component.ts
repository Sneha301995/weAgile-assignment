import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-videoplayer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './videoplayer.component.html',
  styleUrl: './videoplayer.component.css'
})
export class VideoplayerComponent {
  @ViewChild('video') videoRef!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  myLink = "../assets/video/sample.mp4";
  playing = false;
  playbackRate = 1;
  currentTime = 0;
  duration = 0;
  scrubVal = 0;
  showThumbnails = false;
  thumbnails: { time: number; dataUrl: string }[] = [];
  thumbInterval = 5;

  onloadedmetadata() {
    const video = this.videoRef.nativeElement;
    this.duration = video.duration;
  }
  onTimeUpdate() {
    const v = this.videoRef.nativeElement;
    this.currentTime = v.currentTime;
    this.scrubVal = (v.currentTime / v.duration) * 100;

  }
  togglePlay() {
    const v = this.videoRef.nativeElement;
    if (v.paused) {
      v.play();
      this.playing = true;
    } else {
      v.pause();
      this.playing = false;
    }
  }
  skip(seconds: number) {
    const v = this.videoRef.nativeElement;
    v.currentTime = Math.min(this.duration, Math.max(0, v.currentTime + seconds))
  }
  seek(percent: any) {
    const v = this.videoRef.nativeElement;
    v.currentTime = (percent / 100) * this.duration;
  }
  changeSpeed(rate: number) {
    const v = this.videoRef.nativeElement;
    console.log(v);

    v.playbackRate = rate;

  }
  jumpTo(time: number) {
    const v = this.videoRef.nativeElement;
    v.currentTime = time;
    v.pause();
    this.playing = false;
  }
}
