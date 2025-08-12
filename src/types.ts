export interface Person {
  name: string;
  age: number;
  isMarried: boolean;
  hobbies: string[];
}


export interface User {
  id: number | string;
  name: string;
  email: string;
  isActive: boolean;
}



export type Mode = 'light' | 'dark';