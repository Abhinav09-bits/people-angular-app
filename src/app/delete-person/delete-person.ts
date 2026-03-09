import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonService } from '../person';

@Component({
  selector: 'app-delete-person',
  standalone: true,
  template: ''
})
export class DeletePersonComponent {

  constructor(
    private route:ActivatedRoute,
    private service:PersonService,
    private router:Router
  ){

    const id=this.route.snapshot.params['id'];

    this.service.deletePerson(id).subscribe(()=>{
      this.router.navigate(['/']);
    });

  }

}