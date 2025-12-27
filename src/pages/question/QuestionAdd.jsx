import { useState } from "react";
import { generateQuiz } from "../../api/question";

export default function QuestionAdd(){
    const[questions,setQuestion]=useState([]);
    const create=async(e)=>{
        e.preventDefault();
        const subject = e.target.subject.value;
        const number = e.target.number.value;
        const complexity = e.target.complexity.value;
        const jsonString=await generateQuiz(subject,number,complexity);
        const dataArray = JSON.parse(jsonString);
        setQuestion(dataArray);
    }
    return(
        <div className="bg-white">
    <h1>Add new Question</h1><br />
    <form onSubmit={create} className="max-w-sm mx-auto">
     <div className="mb-5">
      <label htmlFor='subject' className="block mb-2.5 text-sm font-medium text-heading">Subject</label>
      <input type='text' name="subject" placeholder="Ex: Quantum Physics"  className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"/>
      </div>
       <div className="mb-5">
       <label htmlFor='number' className="block mb-2.5 text-sm font-medium text-heading">Number of Questions</label>
      <input type='number' name="number" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"/>
      </div>
       <div className="mb-5">
       <label htmlFor='complexity' className="block mb-2.5 text-sm font-medium text-heading">Complexity</label>
      <select name="complexity" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body">
   <option value="simple">Simple</option> <option value="average">Average</option> <option value="complex">Complex</option> </select> </div>
      
      <input type='submit' value='Create'  className=" bg-slate-900 text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"/>
    </form>
{questions.map((question, qIndex) => (
    <div key={qIndex} className="mb-6 p-4 bg-slate-900 rounded-lg text-white">
        <h3 className="mb-4">{question.question}</h3>
        
        {question.options.map((option, oIndex) => (
            <div 
                key={oIndex} 
                className={`p-3 rounded mb-2 flex justify-between items-center ${
                    oIndex === question.correct_index 
                    ? 'bg-green-900/30 border border-green-500' 
                    : 'bg-slate-800'
                }`}
            >
                <span>{option}</span>
                
                {/* Check if this specific option is the correct one */}
                {oIndex === question.correct_index && (
                    <span className="text-green-400">✅</span>
                )}
            </div>
        ))}
    </div>
))}
        </div>
    );
}