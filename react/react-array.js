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
const data = [
  { firstname: 'Joe' },
  { firstname: 'Maria' },
  { firstname: 'Sam' },
  { firstname: 'Sally' },
];

// call react createRoot() and then render() to output a component into an existing html element
const root = ReactDOM.createRoot(document.getElementById('myApp'));
root.render(
  <ProjectList list={data} message1="Hello" message2="Welcome to React" />
);