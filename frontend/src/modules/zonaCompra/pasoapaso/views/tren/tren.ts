import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import {Billete} from '../../../../_shared_/views/billete/billete';

@Component({
  imports: [
    RouterLink,
    Billete
  ],
  selector: 'app-tren',
  templateUrl: './tren.html',
})
export class Tren {

}
