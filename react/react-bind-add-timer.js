'use strict';

// define a react page component using traditional pure JS
function ProjectList(props) {
  // return some output for the component using JSX
  return <div>
      <h1>{props.message1}</h1>
      <p>{props.message2}</p>
      <ol>
        {
          // use map() to loop thru array passed in props.list, creating new element for each array value
          props.list.map( 
            // copy current array value into item and pass to arrow function
            (item,index) => (
              <li key={index}>
                {item.firstname}
              </li>
            )
          )
        }
      </ol>
    </div>;
}

// define dataset as array in a variable
let data = [
  { firstname: 'Joe' },
  { firstname: 'Maria' },
  { firstname: 'Sam' },
  { firstname: 'Sally' },
];

// this time we make a simplistic timer-triggered call to react every second
// so we put our code calling react into a named function we can use setInterval() with
function updateComponent() {
  // call render() to output a component into an existing html element
  root.render(
    <ProjectList list={data} message1="Hello" message2="Welcome to React" />
  );
}

// call react createRoot() with an existing html element
const root = ReactDOM.createRoot(document.getElementById('myApp'));

// call updateComponent every second
setInterval( updateComponent, 1000 );

// use pure JS to append new value onto array in data
function addData() {
  // get content user entered into html text input
  const fieldvalue = document.getElementById('addfield').value;
  // if not empty, append new object value onto end of array in data
  if (fieldvalue !== "") {
    data.push( { firstname: fieldvalue } );
    // might as well refresh the react component's output
    updateComponent();
  }
}
