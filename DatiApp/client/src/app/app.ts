import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { last, lastValueFrom } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
private http = inject(HttpClient);
protected members = signal<any>([])

  protected readonly title = ('Dating App');

  async ngOnInit() {
    this.members.set(await this.GetMembers())
  }
    
  async GetMembers(){
    try
    {
      return  lastValueFrom( this.http.get('https://localhost:5001/api/members'))
    } 
    catch (error) 
    {
      console.log(error);
      throw error;
    }
  }

  
}
