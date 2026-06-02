import { Routes } from '@angular/router';
import { CoursesComponent } from './course.component';

export const coursesRoutes: Routes = [
    { path: '', redirectTo: 'courses', pathMatch: 'full' },
    { path: 'courses', component: CoursesComponent },
];
