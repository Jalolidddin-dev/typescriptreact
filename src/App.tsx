import type { Mode, Person, User } from './types';

function App() {
  // let fullName: string | number = 34;

  // fullName = 'salom';

  // console.log(fullName);

  const submitHandler = (e: string | number) => {
    console.log(e);
  };

  // let numbers: [number, string, number, number, number] = [1, "salom", 3, 4, 5];

  // numbers = [1, "fdsf", 3, 4, 5];
  // console.log(numbers);

  const users: (string | number)[] = [
    'Akmal',
    'Bobur',
    'Anvar',
    'Asror',
    'Axror',
    12,
  ];
  console.log(users);

  // interface va type

  const person: Person = {
    name: 'Akmal',
    age: 45,
    isMarried: true,
    hobbies: ['football', 'tennis', 'chess'],
  };

  console.log(person);

  const user: User = {
    id: 'e2eqeqqweq81234234h4hjwewq',
    name: 'Akmal',
    email: 'salom@gmail.com',
    isActive: true,
  };


  console.log(user);

const  mode: Mode = 'dark'

console.log(mode)

  return (
    <div>
      <button onClick={() => submitHandler('Cliked btn')}>Clicked</button>
    </div>
  );
}

export default App;
