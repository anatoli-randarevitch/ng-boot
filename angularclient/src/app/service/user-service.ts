import { Injectable } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private apollo: Apollo) {
  }

  findAll(): Observable<any[]> {
    return this.apollo.query<any>({
      fetchPolicy: 'no-cache',
      query: gql`
        query {
          users {
            id
            name
            email
          }
        }
      `
    }).pipe(
      map(result => result.data.users)
    );
  }

  save(user: any): Observable<any> {
    return this.apollo.mutate({
      mutation: gql`
        mutation($name: String!, $email: String!) {
          addUser(name: $name, email: $email) {
            id
            name
            email
          }
        }
      `,
      variables: {
        name: user.name,
        email: user.email
      }
    });
  }
}
