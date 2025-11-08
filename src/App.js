// App.js
import HelloWorld from './HelloWorld';
import Greeting from './Greeting';
import Profil from './Profil';
import Voiture from './Voiture';
import ListeCourses from './ListeCourses';

function App() {
  const utilisateur = { nom: 'MARGHOUB', photo: '/abla.jpg' };
  
  return (
    <div>
      <HelloWorld />
      <Greeting prenom="Abla" />
      <Profil utilisateur={utilisateur} taille={150} />
      <Voiture marque="Ford" modele="Mustang" couleur="Rouge" />
      <Voiture marque="BMW" modele="X5" couleur="Noir" />
      <Voiture marque="Renault" modele="Clio" couleur="Rouge" />
      <p>Liste de courses 1:</p>
      <ListeCourses elements={['Pommes', 'Bananes', 'Oranges']} />
      <p>Liste de courses 2:</p>
      <ListeCourses elements={['Pain', 'Fromage', 'Jambon', 'Lait']} />
    </div>
  );
}

export default App;