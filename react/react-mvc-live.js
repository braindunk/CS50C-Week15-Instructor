'use strict';

// 1. define a react jsx page component using a traditional JS function
// note that react will pass an object value to my function's props variable
function FirstComponent(props) {
  // let's use JSX to make a virtual html element with embedded expressions
  return (
    <div>
      <h1>{props.message1}</h1>
      <p>{props.message2}</p>
    </div>
  );
}

// 2. let's use our new component and call react to render it into the html page
// call react createRoot() to define the application's root html element
const el = document.getElementById( 'myApp' );
const root = ReactDOM.createRoot( el );
// call render() to output a component into the existing html root element
root.render(
  <React.Fragment>
    <FirstComponent message1="Hello there" message2="Welcome to React!" />
    <FirstComponent message1="Again?" message2="Yes!" />
    <FirstComponent message1="What?" message2="Why?" />
  </React.Fragment>
);