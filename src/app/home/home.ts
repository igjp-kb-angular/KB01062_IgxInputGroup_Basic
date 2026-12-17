import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IgxInputDirective,
  IgxInputGroupComponent,
  IgxLabelDirective,
} from '@infragistics/igniteui-angular/input-group';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, IgxInputGroupComponent, IgxLabelDirective, IgxInputDirective],
})
export class Home {
  protected readonly lastName = signal('田中');
  protected readonly firstName = signal('和司');
}
