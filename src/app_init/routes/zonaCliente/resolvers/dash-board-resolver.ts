import { ResolveFn } from '@angular/router';
import IDashBoardOption from '../../../../modulos/zonaCliente/dashboard/_shared_/models/IDashBoardOption';
import { DashBoardService } from '../../../../modulos/zonaCliente/dashboard/_shared_/controllers/services/dash-board-service';
import { inject } from '@angular/core';

export const dashBoardResolver: ResolveFn<IDashBoardOption[]> = (route, state) => {
  const _dashBoardService = inject(DashBoardService);
  return _dashBoardService.getOpcionesDashBoard();
};
