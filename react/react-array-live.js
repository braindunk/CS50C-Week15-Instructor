'use strict';

// 1. define dataset as array in a variable
const data = [
  { firstname: 'Joe', lastname: 'Smith', imagepath: 'cat4.png' },
  { firstname: 'Maria', lastname: 'Jones', imagepath: 'cat4.png' },
  { firstname: 'Sam', lastname: 'Frank', imagepath: 'cat4.png' },
  { firstname: 'Sally', lastname: 'Jane', imagepath: 'cat4.png' }
];

// 2. define react jsx page component using pure js function
function ProjectList(props) {
  // return output for the component 
  return (
    <div>
      <h1>{props.message1}</h1>
      <p>{props.message2}</p>
      <ol>
        {
          // use map() method to loop thru the array of object vals saved in data variable
          props.list.map(
            (item,index) => (
              <li key={index}>
                <strong>{item.firstname}</strong>
                <em>{item.lastname}</em>
                <br />
                <img src={item.imagepath} alt={item.firstname} />
              </li>
            )
          )
        }
      </ol>
    </div>
  );
}

// 3. call react createRoot() and then render() to output a component into an existing html element
const root = ReactDOM.createRoot( document.getElementById('myApp') );
root.render(
  <ProjectList list={data} message1="Hello" message2="Welcome" />
);