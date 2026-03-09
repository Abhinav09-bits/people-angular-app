import { Component } from '@angular/core';
import { ActivatedRoute,Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PersonService } from '../person';

@Component({
 selector:'app-edit-person',
 standalone:true,
 imports:[FormsModule,CommonModule],
 templateUrl:'./edit-person.html'
})
export class EditPersonComponent{

 person:any={};

 constructor(
  private route:ActivatedRoute,
  private service:PersonService,
  private router:Router
 ){

  const id=this.route.snapshot.params['id'];

  this.service.getPerson(id).subscribe((data)=>{
    this.person=data;
  });

 }

 update(){

  const id=this.route.snapshot.params['id'];

  this.service.updatePerson(id,this.person).subscribe(()=>{
    this.router.navigate(['/']);
  });

 }

}