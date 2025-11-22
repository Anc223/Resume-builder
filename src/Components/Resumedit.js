import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function Resumedit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState({
        name: '', email: '', gender: '', contact: '', address: '',
        degree: '', institution: '', cgpa: '', companyname: '', position: '', duration: '',
        skills:'', languages:''
    });

    useEffect(() => {
        axios.post(`http://localhost:4000/viewresumebyid/${id}`)
            .then(res => {
                const resume = res.data.data;
                setData({
                    name: resume.name,
                    email: resume.email,
                    gender: resume.gender,
                    contact: resume.contact,
                    address: resume.address,
                    degree: resume.degree,
                    institution: resume.institution,
                    cgpa: resume.cgpa,
                    companyname: resume.companyname,
                    position: resume.position,
                    duration: resume.duration,
                    skills: resume.skills,
                    languages: resume.languages
                });
            })
            .catch(err => {
                console.error(err);
            });
    }, [id]);

    console.log(id);
    

    function change(e) {
        setData({ ...data, [e.target.name]: e.target.value });
    }

    const submit = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:4000/updateresume/${id}`, data)
            .then((res) => {
                console.log(data);
                alert("Resume updated successfully!");
                navigate(`/viewres/${id}`); 
            })
            .catch((err) => {
                console.error(err);
                alert("Failed to update resume.");
            });
    };

    return (
        <div className='adblg-main'>
            <div className='adblog-bg'>
                <div className='adm-post'>
                    <h3>Edit Resume</h3><br />
                    <form onSubmit={submit}>
                        <h3>Personal Information</h3>
                        <label>Name</label><br />
                        <input type='text' placeholder='Enter fullname' value={data.name} onChange={change} name='name' required /><br /><br />
                        <label>Email</label><br />
                        <input type='text' placeholder='Enter email' value={data.email} onChange={change} name='email' required /><br /><br />
                        <label>Phone Number</label><br />
                        <input type='text' placeholder='Enter phone number' value={data.contact} onChange={change} name='contact' required /><br /><br />
                        <label>Address</label><br />
                        <input type='text' placeholder='Enter address' value={data.address} onChange={change} name='address' required /><br /><br />

                        <h3>Educational Qualifications</h3>
                        <label>Degree</label><br />
                        <input type='text' placeholder='Enter degree'  value={data.degree} onChange={change} name='degree' required /><br /><br />
                        <label>Institution</label><br />
                        <input type='text' placeholder='Enter institution'  value={data.institution} onChange={change} name='institution' required /><br /><br />
                        <label>CGPA</label><br />
                        <input type='number' step="any" placeholder='Enter CGPA'  value={data.cgpa} onChange={change} name='cgpa' required /><br /><br />

                        <h3>Work Experience</h3>
                        <label>Company Name</label><br />
                        <input type='text' placeholder='Enter company name' value={data.companyname} onChange={change} name='companyname' required /><br /><br />
                        <label>Position</label><br />
                        <input type='text' placeholder='Enter position'  value={data.position} onChange={change} name='position' required /><br /><br />
                        <label>Duration</label><br />
                        <input type='text' placeholder='Enter duration'  value={data.duration} onChange={change} name='duration' required /><br /><br />
                        <h3>Skills</h3>
                        <input type='text' placeholder='Enter skills' value={data.skills} onChange={change} name='skills' required /><br /><br />
                        <h3>Languages</h3>
                        <input type='text' placeholder='Enter languages' value={data.languages} onChange={change} name='languages' required /><br /><br />
                        <button className='adbtn-1' type='submit'>Save</button>
                        <button className='adbtn-2' type='reset'>Discard</button>
                        <a className='adblg-bck' href='/'>Back</a>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Resumedit;
