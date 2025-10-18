import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FaIconLibrary, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { fontAwesomeIcons } from './shared/font-awesome-icons';
import { Navigation } from "./layout/navigation/navigation";
import { Library } from "./layout/library/library";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FontAwesomeModule, Navigation, Library],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App implements OnInit{
  protected readonly title = signal('spotify-clone-front');
  private faIconLibrary:FaIconLibrary =inject(FaIconLibrary);

  ngOnInit(): void {
    this.initFontAwesome();
  }
  initFontAwesome() {
    this.faIconLibrary.addIcons(...fontAwesomeIcons)
  }
}
