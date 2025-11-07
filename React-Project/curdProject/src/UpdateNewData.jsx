import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

function Edit() {
  const [id, sid] = useState("");
  const [name, sn] = useState("");
  const [email, se] = useState("");
  const params = useParams();
  const navigate = useNavigate();
  const url = "http://localhost:3000/students/" + params.id;

   useEffect(() => {
    getData();
  }, []);
  const getData = async () => {
    let response = await fetch(url);
    response = await response.json();
    sid(response.id);
    sn(response.name);
    se(response.email);
  };

  const Ud = async (e) => {
    e.preventDefault();
    let response = await fetch(url, {
      method: "put",
      body: JSON.stringify({ id, name, email }),
    });
    response = await response.json();
    if (response) {
      alert("Data Updated");
      navigate("/");
    } else alert("Error");
  };
  return (
    <>
      <h2 className="text-center text-success">Edit & Update Data</h2>
      <div>
        <form action="" className="mx-auto w-50">
          <input
            type="text"
            value={id}
            className="form-control"
            placeholder="Enter your id"
            style={{ width: "300px" }}
            onChange={(event) => sid(event.target.value)}
          />
          <br />
          <input
            type="text"
            value={name}
            className="form-control"
            placeholder="Enter your name"
            style={{ width: "300px" }}
            onChange={(event) => sn(event.target.value)}
          />
          <br />
          <input
            type="text"
            value={email}
            className="form-control"
            placeholder="Enter your email"
            style={{ width: "300px" }}
            onChange={(event) => se(event.target.value)}
          />
          <br />
          <button className="btn btn-success" onClick={Ud}>
            Update New Data
          </button>
        </form>
      </div>
    </>
  );
}
export default Edit;
