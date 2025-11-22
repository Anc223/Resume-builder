import React, { useEffect, useState } from 'react';
import './Viewres.css';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import jsPDF from 'jspdf';

function Viewres() {
  const [data, setData] = useState({});
  const { id } = useParams();

  useEffect(() => {
    axios.post(`http://localhost:4000/viewresumebyid/${id}`)
      .then((res) => {
        setData(res.data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);

  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text(`${data.name||''}` ,20, 20);

    doc.setFontSize(12);
    doc.text(`Email: ${data.email || ''}`, 20, 40);
    doc.text(`Contact: ${data.contact || ''}`, 20, 50);
    doc.text(`Address: ${data.address || ''}`, 20, 60);

    doc.text("Educational Qualifications", 20, 75);
    doc.text(`Degree: ${data.degree || ''}`, 20, 85);
    doc.text(`Institution: ${data.institution || ''}`, 20, 95);
    doc.text(`CGPA: ${data.cgpa || ''}`, 20, 105);

    doc.text("Experience", 20, 120);
    doc.text(`Company Name: ${data.companyname || ''}`, 20, 130);
    doc.text(`Position: ${data.position || ''}`, 20, 140);
    doc.text(`Duration: ${data.duration || ''}`, 20, 150);

    doc.text("Skills", 20, 165);
    doc.text(`${data.skills || ''}`, 20, 175);

    doc.text("Languages Known", 20, 190);
    doc.text(`${data.languages || ''}`, 20, 200);

    doc.save(`${data.name || 'resume'}.pdf`);
  };

  return (
    <div className='blg1-bg'>
      <div className="card">
        <button className='pdf-btn' onClick={downloadPDF}>Download PDF</button>
        <div className="card-body">
          <h5 className="card-title">{data.name}</h5>

          <h2>Contact</h2>
          <p className="card-text">Email: {data.email}</p>
          <p className="card-text">Contact: {data.contact}</p>
          <p className="card-text">Address: {data.address}</p>

          <h2>Educational Qualifications</h2>
          <p className="card-text">Degree: {data.degree}</p>
          <p className="card-text">Institution: {data.institution}</p>
          <p className="card-text">CGPA: {data.cgpa}</p>

          <h2>Experience</h2>
          <p className="card-text">Company Name: {data.companyname}</p>
          <p className="card-text">Position: {data.position}</p>
          <p className="card-text">Duration: {data.duration}</p>

          <h2>Skills</h2>
          <p className="card-text">{data.skills}</p>

          <h2>Languages Known</h2>
          <p className="card-text">{data.languages}</p>

          <Link to={`/editres/${id}`}>
            <button className='upt-btn1'>Edit</button>
          </Link>
          <button className='upt-btn2'>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default Viewres;
