import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { ConfirmDialogComponent } from './components/confirm-dialog.component';
import { HeaderComponent } from './components/header.component';
import { IconComponent } from './components/icon.component';
import { PagerComponent } from './components/pager.component';
import { ProfileComponent } from './components/profile.component';
import { SidebarComponent } from './components/sidebar.component';
import { ToastComponent } from './components/toast.component';
import { TourCardComponent } from './components/tour-card.component';
import { DropdownDirective } from './directives/dropdown.directive';
import { RoleDirective } from './directives/role.directive';
import { SeatsDirective } from './directives/seats.directive';
import { DaysPipe } from './pipes/days.pipe';
import { PriceRubPipe } from './pipes/price-rub.pipe';
import { SearchFilterPipe } from './pipes/search-filter.pipe';
import { SortByPipe } from './pipes/sort-by.pipe';
import { StatusLabelPipe } from './pipes/status-label.pipe';

const DECLARATIONS = [
  IconComponent,
  ToastComponent,
  ConfirmDialogComponent,
  PagerComponent,
  TourCardComponent,
  SidebarComponent,
  HeaderComponent,
  ProfileComponent,
  DropdownDirective,
  RoleDirective,
  SeatsDirective,
  PriceRubPipe,
  DaysPipe,
  StatusLabelPipe,
  SearchFilterPipe,
  SortByPipe,
];

/** Лаб. №6_1: общий модуль — подключает формы, роутер и общие сущности для всех модулей */
@NgModule({
  declarations: DECLARATIONS,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  exports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, ...DECLARATIONS],
})
export class SharedModule {}
