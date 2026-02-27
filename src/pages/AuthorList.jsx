import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AuthorList() {
  let [authors, setAuthors] = useState();

  useEffect(()=>{
    getAllAuthors()
  },[])

  let baseurl = "http://127.0.0.1:8000";

  async function getAllAuthors() {
    let url = `${baseurl}/authors/`;

    let response = await axios.get(url);

    if (response.status === 200) {
      
      setAuthors(response.data);
    } else {
      console.log("error in fetching books");
    }
  }
  return (
    <>
      <div className="container py-5 mt-3 bg-light">
        <h1 className="text-center mb-4">Authors</h1>
        <div className="d-flex justify-content-end">
          <Link to={'/authors-create/'} className="btn btn-primary my-2">Add Author</Link>
          </div>
          <div className="row g-4">
          {authors?.map((author) => (
            <div className="col-md-4 text-decoration-none"key={author.id}>

              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">{author.name}</h5>
                  <h5 className="card-title">{author.dob}</h5>

                </div>
              </div>
            
            </div>
          ))}
        </div>
      </div>
    </>
  );
}



export default AuthorList