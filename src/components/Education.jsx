import { useState } from "react";
import "../styles/education.css";

function Education(){
    const [editing, setEditing] = useState(true);
    const [educations, setEducations] = useState([
        {
        id: Date.now(),
        schoolName: "",
        studySubject: "",
        startDate: "",
        endDate: ""
    }
    ]);

    const addEducation = ()=>{
        setEducations(prev => [...prev, {
            id: Date.now() + Math.random(),
            schoolName: "",
            studySubject: "",
            startDate: "",
            endDate: ""
        }]);
    }

    const handleSubmit = () =>{
        setEditing(false);
    }

    const handleEdit = () =>{
        setEditing(true);
    }

    const updateEducation = (id, key, value) => {
        setEducations(prev => prev.map(ed => ed.id === id ? {...ed, [key]:value} : ed));
    }

    const removeEducation = (id) => {
        setEducations(prev => prev.filter(ed => ed.id !== id));
    }

    return (
        <>
        {editing ?  <div className="education-section">
                        {educations.map(ed => (
                            <div key={ed.id} className="education-item">
                                <div className="form-item">
                                    <label> School </label>
                                    <input 
                                        type='text'
                                        placeholder="Enter school Name"
                                        value={ed.schoolName}
                                        onChange={(event) => updateEducation(ed.id, "schoolName", event.target.value)}
                                    />
                                </div>
                                <div className="form-item">
                                    <label>Subject of Study </label>
                                    <input 
                                        type='text'
                                        placeholder="Enter your Subject Study"
                                        value={ed.studySubject}
                                        onChange={(event) => updateEducation(ed.id, "studySubject", event.target.value)}
                                    />
                                </div>
                                <div className="form-item">
                                    <label>Start date </label>
                                    <input 
                                        type="date"
                                        placeholder="Starting date"
                                        value={ed.startDate}
                                        onChange={(event) => updateEducation(ed.id, "startDate", event.target.value)}
                                    />
                                </div>
                                <div className="form-item">
                                    <label>End Date </label>
                                    <input 
                                        type="date"
                                        placeholder="End date"
                                        value={ed.endDate}
                                        onChange={(event) => updateEducation(ed.id, "endDate", event.target.value)}
                                    />
                                
                                </div>

                                <button className="remove" onClick={()=>{removeEducation(ed.id)} }>Remove Education</button>
                            </div> 
                        )) }
                        <div className="controls">
                            <button onClick={addEducation} className="add">Add Education</button>
                            <button onClick={handleSubmit} className="submit">Submit</button>
                        </div>
                    </div>
                :   <div className="education-display">
                        {educations.map(ed =>(
                            <div className="education">
                                <h2>School: {ed.schoolName || '—'}</h2>
                                <h3>Field: {ed.studySubject || '—'}</h3>
                                <p>{ed.startDate || '—'} — {ed.endDate || '—'}</p>
                            </div>
                        ))}

                        <button onClick={handleEdit} className="add">Edit</button>
                    </div>
        }
        </>
    )
}

export default Education;