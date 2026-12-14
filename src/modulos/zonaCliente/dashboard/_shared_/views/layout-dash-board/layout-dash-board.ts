import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import IDashBoardOption from '../../models/IDashBoardOption';

@Component({
  imports: [RouterOutlet],
  selector: 'app-layout-dash-board',
  styleUrl: './layout-dash-board.css',
  templateUrl: './layout-dash-board.html',
})
export class LayoutDashBoard {
  activatedRoute=inject(ActivatedRoute);
  router=inject(Router); 

  dashBoardOptions=this.activatedRoute.snapshot.data['dashBoardOptions'] as IDashBoardOption[];

  CargarOpcDashBoard(subOption:IDashBoardOption){
    this.router.navigateByUrl(subOption.path);
  }

}
