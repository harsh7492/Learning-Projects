import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

function DisplayData(){
    const navigate=useNavigate(); //hook for navigate to jump another page
    const [studentData,setStudentData]=useState([])
    useEffect(()=>{
        renderData();
    },[]);
    function renderData(){
        const url="http://localhost:3000/students";
        fetch(url).then(response=>response.json()).then(data=>setStudentData(data),error=>console.error('Error Fetching data',error)) //fetch by default get method
    }
    const deleteData=async(id)=>{
         const url="http://localhost:3000/students";
         let response=await fetch(url+'/'+id,{
            method:'delete',
         })
         response=await response.json();
         if(response){
            alert('Student Data Deleted')
            renderData()
         }
        else
            alert('Error')
    }
    const edit=(id)=>{
        navigate("/edit/"+id)
    }
    return(
        <>
        <h2 className="text-center text-primary">Fetching Data From API </h2>
        <table className="table table-hover mx-auto w-50">
            {/*  mx-auto w-50 used for center and width*/}
            <thead>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Action</th>
            </thead>
            <tbody>
                {
                    studentData.map((data)=>(
                       <tr key={data.id}>  
                          <td>{data.id}</td>
                          <td>{data.name}</td>
                          <td>{data.email}</td>
                          <td>
                            <button className="btn btn-danger" onClick={()=>{deleteData(data.id)}}>Delete</button>
                          </td>
                           <td>
                            <button className="btn btn-warning" onClick={()=>{edit(data.id)}}>Edit</button>
                          </td>

                       </tr>
                    ))
                }
            </tbody>
        </table>
        </>
    );
}
export default DisplayData;