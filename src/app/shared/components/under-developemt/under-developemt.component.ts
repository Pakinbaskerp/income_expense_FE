import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-under-developemt',
  imports: [],
  templateUrl: './under-developemt.component.html',
  styleUrl: './under-developemt.component.css',
})
export class UnderDevelopemtComponent {
   title = 'Under Development';
  subtitle = 'This feature is currently being built.';

  constructor(private route: ActivatedRoute) {
    const data = this.route.snapshot.data as {
      title?: string;
      subtitle?: string;
    };

    if (data?.title) this.title = data.title;
    if (data?.subtitle) this.subtitle = data.subtitle;
  }
}
