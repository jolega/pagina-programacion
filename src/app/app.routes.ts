import { Routes } from '@angular/router';


export const routes: Routes = [
  { path: 'javascript', loadComponent: () => import('./pages/javascript/javascript.component').then(m => m.JavascriptComponent) },
  { path: 'css', loadComponent: () => import('./pages/css/css.component').then(m => m.CssComponent) },
  { path: 'node', loadComponent: () => import('./pages/node/node.component').then(m => m.NodeComponent) },
  { path: 'react', loadComponent: () => import('./pages/react/react.component').then(m => m.ReactComponent) },
  { path: '', redirectTo: 'javascript', pathMatch: 'full' }
];
