import { Link } from "react-router-dom";

export default function Question(){
    return(
        <div>
            <div className="mb-5">Question Details | <Link to="/questionadd">Add Question</Link></div> 
            <p>The questions will be listed here...</p>
            </div>
    );
    
}