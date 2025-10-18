import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-library',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './library.html',
  styleUrls: ['./library.scss']
})
export class Library {

}
