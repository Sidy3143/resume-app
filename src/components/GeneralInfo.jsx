import { useState } from "react";
import "../styles/general.css";

function GeneralInfo(){
    const [editing, setEditing] = useState(true);
    const [inputData, setInputData] = useState({
        name: "",
        email: "",
        phone: ""
    })

    const handleSubmit = () =>{
        setEditing(false);
    }

    const handleEdit = () =>{
        setEditing(true);
    }

    return (
        <>
        {editing ?  <div className="general-section">
                        <div className="form-item">
                            <label>Name</label>
                            <input 
                                type='text'
                                placeholder="Name"
                                value={inputData.name}
                                onChange={(event) => setInputData({...inputData, name: event.target.value})}
                            />
                        </div>
                        <div className="form-item">
                            <label>Email</label>
                            <input 
                                type='email'
                                placeholder="Email"
                                value={inputData.email}
                                onChange={(event) => setInputData({...inputData, email: event.target.value})}
                            />
                        </div>
                        <div className="form-item">
                            <label>Phone Number</label>
                            <input 
                                type='number'
                                placeholder="Phone number"
                                value={inputData.phone}
                                onChange={(event) => setInputData({...inputData, phone: event.target.value})}
                            />
                        </div>

                        <button onClick={handleSubmit}>Submit</button>
                    </div>
                :   <div className="info-display">
                        <h3>{inputData.name}</h3>
                        <p>{inputData.email}</p>
                        <p>{inputData.phone}</p>

                        <button onClick={handleEdit}>Edit</button>
                    </div>
        }
        </>
    )
}

export default GeneralInfo;