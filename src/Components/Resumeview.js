import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Resumeview.css'

function Resumeview() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:4000/viewresume')
      .then((res) => {
        setData(res.data.data); 
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div className='blg-bg'>
      <div className='row'>
        {data.map((e) => (
          <div className="card" key={e._id}>
            <div className="card-body">
              <h5 className="card-title">Name: {e.name}</h5>
              <p className="card-text">Email:{e.email}</p>
              <p className="card-text">Degree: {e.degree}</p>

              <Link to={`/viewres/${e._id}`} className="btn btn-primary mt-2">Read more...</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Resumeview;
