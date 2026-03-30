'use strict';

// define a react page component using traditional pure JS
function FirstComponent(props) {
  // return some output for the component using JSX
  return <div>
      <h1>{props.message1}</h1>
      <p>{props.message2}</p>
    </div>;
}

// call react createRoot() and then render() to output a component into an existing html element
const root = ReactDOM.createRoot(document.getElementById('myApp'));
root.render(
  <FirstComponent message1="Hello" message2="Welcome to React" />
);