import { useState } from "react";
import "../styles/experience.css";

function Experience(){
    const [editing, setEditing] = useState(true);

    const [experiences, setExperiences] = useState([
        {
        id: Date.now(),
        companyName: "",
        position: "",
        responsibilities: "",
        startDate: "",
        endDate: ""
    }
    ]);

    const addExperience = ()=>{
        setExperiences(prev => [...prev, {
            id: Date.now() + Math.random(),
            companyName: "",
            position: "",
            responsibilities: "",
            startDate: "",
            endDate: ""
        }]);
    }

    const updateExperience = (id, key, value) => {
        setExperiences(prev => prev.map(exp => exp.id === id ? {...exp, [key]:value} : exp));
    }

    const removeExperience = (id) => {
        setExperiences(prev => prev.filter(exp => exp.id !== id));
    }

    const handleSubmit = () =>{
        setEditing(false);
    }

    const handleEdit = () =>{
        setEditing(true);
    }

    return (
        <>
        {editing ?  <div className="experience-section">
                        {experiences.map(exp => (
                            <div key={exp.id} className="experience-item">
                                <div className="form-item">
                                    <label> Company </label>
                                    <input 
                                        type='text'
                                        placeholder="Enter Company Name"
                                        value={exp.companyName}
                                        onChange={(event) => updateExperience(exp.id, "companyName", event.target.value)}
                                    />
                                </div>
                                <div className="form-item">
                                    <label>Job title </label>
                                    <input 
                                        type='text'
                                        placeholder="Enter your position"
                                        value={exp.position}
                                        onChange={(event) => updateExperience(exp.id, "position", event.target.value)}
                                    />
                                </div>
                                <div className="form-item">
                                    <label>Responsibilities: </label>
                                    <textarea 
                                        type='text'
                                        placeholder="Enter Main responsibilities"
                                        value={exp.responsibilities}
                                        onChange={(event) => updateExperience(exp.id, "responsibilities", event.target.value)}
                                    />
                                </div>
                                <div className="form-item">
                                    <label>Start date </label>
                                    <input 
                                        type="date"
                                        placeholder="Starting date on the job"
                                        value={exp.startDate}
                                        onChange={(event) => updateExperience(exp.id, "startDate", event.target.value)}
                                    />
                                </div>
                                <div className="form-item">
                                    <label>End Date </label>
                                    <input 
                                        type="date"
                                        placeholder="End date of the job"
                                        value={exp.endDate}
                                        onChange={(event) => updateExperience(exp.id, "endDate", event.target.value)}
                                    />
                                
                                </div>

                                <button className="remove" onClick={()=>{removeExperience(exp.id)} }>Remove Experience</button>
                            </div> 
                        )) }
                        <div className="controls">
                            <button onClick={addExperience} className="add">Add Experience</button>
                            <button onClick={handleSubmit} className="submit">Submit</button>
                        </div>
                    </div>
                :   <div className="experience-display">
                        {experiences.map(exp =>(
                            <div className="experience">
                                <h2>{exp.position || '—'} at {exp.companyName || '—'}</h2>
                                <p>{exp.startDate || '—'} — {exp.endDate || '—'}</p>
                                <p>{exp.responsibilities}</p>
                            </div>
                        ))}

                        <button onClick={handleEdit} className="add">Edit</button>
                    </div>
        }
        </>
    )
}

export default Experience;