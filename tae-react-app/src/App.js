import logo from "./logo.svg";
import "./App.css";
import GenericButton from "./components/GenericButtons/GenericButton";

function App() {
  function handleClick() {
    console.log("Button was clicked!");
  }
  function pindotButton() {
    console.log("pindotButton was clicked!");
  }

  const apiArray = [
  { name: 'Prettier', author: 'Rebecca', downloadLink: 'http://example.com/prettier', },
  { name: 'ESLint', author: 'James', downloadLink: 'http://example.com/eslint' },
  { name: 'React Router', author: 'Sophia', downloadLink: 'http://example.com/react-router' },
  { name: 'Axios', author: 'Daniel', downloadLink: 'http://example.com/axios' },
  { name: 'Tailwind CSS', author: 'Emma', downloadLink: 'http://example.com/tailwind' },
  { name: 'Redux Toolkit', author: 'Michael', downloadLink: 'http://example.com/redux-toolkit' },
  { name: 'Vite', author: 'Olivia', downloadLink: 'http://example.com/vite' },
  { name: 'Next.js', author: 'Ethan', downloadLink: 'http://example.com/nextjs' },
  { name: 'Node.js', author: 'Lucas', downloadLink: 'http://example.com/nodejs' },
  { name: 'MongoDB', author: 'Ava', downloadLink: 'http://example.com/mongodb' },
  { name: 'Firebase', author: 'Noah', downloadLink: 'http://example.com/firebase' }
]

  return (
    <div className="App">
      <header className="App-header">
        {/* <GenericButton text="Click Me!" onClick={handleClick} /> */}
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <button onClick = {handleClick}>Click mE! </button>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ryan Lui
        </a>



        {/* <GenericButton text="Pindot me!" onClick={pindotButton} /> */}



        {apiArray.map(({name, author, downloadLink}) => (
          <GenericButton
            key={name}
            text={`${name} by ${author}`}
            onClick={() => console.log(`${name} was clicked! Download link: ${downloadLink}`)}
          />
        ))}


      </header>
    </div>
  );
}

export default App;
