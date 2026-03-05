import './App.css';

const bandNames = [
    {
      name: "Dire Strats", 
    members: "Mark Knopfler, David Knopfler, John Illsley, Pick Whithers", 
    formed: 1977
    },
    {
      name: "R.E.M.", 
    members: "Michael Stipe, Peter Buck, Mike Mills, Billy Berry", 
    formed: 1980
    },
    {
      name: "The Highwaymen",
     members: "Kris Kristofferson, Johnny Cash, David Neal, Waylon Jennings, Willie Nelson", 
     formed: 1985
    },
    {
      name: "Third Eye Blind",
     members: "Stephan Jenkins, Kevin Cadogan, Arion Salazar, Brad Hargreaves", 
     formed: 1997
    }
  ]

function Welcome(){
  return(
    <h1>Criminally underrated bands.</h1>
  );
}

function Band ({name, members, formed}: {name:string, members: string, formed: number}) {

  const singleBand = bandNames[0];

  return (
    <>
      <img/>
      <h2>{name}</h2>
      <h3>The original members: {members} </h3>
      <h3>When they were formed: {formed} </h3>
      
    </>
  );
}

function BandList() {

  return (
    <>
      {
        bandNames.map((singleBand) => (
          <Band {...singleBand} />
        ))
      }
    </>
  );
}

function App() {


  return (
    <>
      <Welcome />
      <BandList />
    </>
  );
}

export default App
