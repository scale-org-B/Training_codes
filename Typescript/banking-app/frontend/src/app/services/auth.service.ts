import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private loggedIn = false;

  private users = [
    {
      username: 'Monika',
      password: '123456'
    }
  ];

  register(username: string, password: string): void {

    this.users.push({
      username,
      password
    });

  }

  login(username: string, password: string): boolean {

    const user = this.users.find(
      u => u.username === username && u.password === password
    );

    if (user) {

      this.loggedIn = true;
      return true;

    }

    return false;

  }

  logout(): void {

    this.loggedIn = false;

  }

  isLoggedIn(): boolean {

    return this.loggedIn;

  }

}