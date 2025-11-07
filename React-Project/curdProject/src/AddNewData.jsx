import { useState } from "react";
import { useNavigate } from "react-router";

function AddNewData() {
  const [id, sid] = useState("");
  const [name, sn] = useState("");
  const [email, se] = useState("");
  const navigate=useNavigate();

  async function AddStudent(e) {
    e.preventDefault();
    console.log(id, name, email);
    const url = "http://localhost:3000/students";
    let response = await fetch(url, {
      method: "Post",
      body: JSON.stringify({ id, name, email }),
    });
    response = await response.json();
    if(response){
        alert('New Students Added');
        navigate("/")
    }
    else
        alert('Error')
  }
  return (
    <>
      <h2 className="text-center text-success">Fetching New Data From API </h2>
      <div>
        <form action="" className="mx-auto w-50">
          <input
            type="text"
            className="form-control"
            placeholder="Enter your id"
            style={{ width: "300px" }}
            onChange={(event) => sid(event.target.value)}
          />
          <br />
          <input
            type="text"
            className="form-control"
            placeholder="Enter your name"
            style={{ width: "300px" }}
            onChange={(event) => sn(event.target.value)}
          />
          <br />
          <input
            type="text"
            className="form-control"
            placeholder="Enter your email"
            style={{ width: "300px" }}
            onChange={(event) => se(event.target.value)}
          />
          <br />
          <button className="btn btn-success" onClick={AddStudent}>
            Add New Data
          </button>
        </form>
      </div>
    </>
  );
}
export default AddNewData;
