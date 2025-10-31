import { Routes } from '@angular/router';
import { VideoplayerComponent } from './videoplayer/videoplayer.component';
import { ChartDataComponent } from './chart-data/chart-data.component';

export const routes: Routes = [
    { path: '', redirectTo: 'video', pathMatch: 'full' },
    { path: 'video', component: VideoplayerComponent },
    { path: 'table', component: ChartDataComponent }
];
