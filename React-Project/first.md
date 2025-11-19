1.npm install json server to create api
2.create file db.json and after that insert data
3.open terminal and type npx json-server db.json after copy Index link
4.after that create react app using npm create vite and then install npm i react-router also install botstrap npm i bootstrap@5.3.8 
5.After that go to src in main .jsx and type import "bootstrap/dist/css/bootstrap.min.css"
6. after that import {BrowserRouter} from 'react-router'
for router remove strict tag and put 
<BrowserRouter>
    <App />
 </BrowserRouter>
 remove css in both app and main jsx
 7.after this create Add and Dislay component 
 8.and import { Routes,Route,Link } from 'react-router' for routing to display one data at time
after that use link and ROutes route in app.jsx and
add bootsrap classess
async function renderData() {
  const url = "http://localhost:3000/students";

  try {
    const response = await fetch(url);       // Wait for the fetch to complete
    const data = await response.json();      // Wait for the JSON to be parsed
    console.log(data);                       // Finally, use the data
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
function renderData() {
  const url = "http://localhost:3000/students";

  fetch(url)
    .then((response) => response.json()) // wait for JSON to be parsed
    .then((data) => {
      console.log(data); // here we finally get the JSON data
    })
    .catch((error) => {
      console.error("Error fetching data:", error);
    });
}
create use Effect to call render fiunction one time and in render function use url and fetch by default get use with then method then in displal data create table and put data using map and key
then Add three text box change method and use state
after that create delete method and delete button
 npx json-server db.json