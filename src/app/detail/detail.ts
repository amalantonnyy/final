import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
    item:any;
    id: number =0;

  constructor(private apiservice: ApiService, private cdr: ChangeDetectorRef, private route: ActivatedRoute){}

  ngOnInit(){
    this.id = Number(this.route.snapshot.params['id']);
    this.apiservice.getitem(this.id).subscribe((data: any) =>{
      this.item = data;
      this.cdr.detectChanges();
    });

  }
}
