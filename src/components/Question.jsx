import  { useState } from "react";

const Question = ({title,description}) =>
{

    const [show, setShow] = useState(false);

    const handleShow = () =>
    {
        setShow(!show)
    }
    return (
        <div className="card">

            <div className="card-header">
                <h2 className="card-title">{title}</h2>
                <span className="card-icon" onClick={handleShow}>{ show?<i className="fas fa-plus"></i>:<i className="fas fa-minus"></i>}</span>
            </div>
            
            <div className="card-body">
                {
                    show && description
                }
           </div>
            
        </div>
    )
}
 
export default Question