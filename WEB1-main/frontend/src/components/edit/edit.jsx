import { useState,useEffect } from 'react';
import axios from'axios'
import './edit.css';
import Journal from '../journal/Journal';
import {useParams} from 'react-router-dom';
function edit1() {
   
   const [successMessage, setSuccessMessage] = useState('');
   const [errorMessage, setErrorMessage] = useState('');
   const [title_of_paper,setTitle_of_paper] = useState('')
   const[year_of_pubication,setYear_of_pubication] =useState('')
   const[faculty_name,setFaculty_name]=useState('')
   const[Number_of_Co_Authors,setNumber_of_Co_Authors] =useState('')
   const[ISSN_or_ISBN,setISSN_or_ISBN]  = useState('')
   const[title_of_journal,setTitle_of_journal] =useState('')
   const[Journal_Name,setJournal_Name]=useState('')
   const[page_no,setPage_no]=useState('')
   const[ vol_no,setVol_no]  =useState('')
   const[issue_no,setIssue_no]=useState('')
   const[Impact_factor,setImpact_factor]=useState('')
   const[Type_of_author,setType_of_author] =useState('')
   const[UGC_approved,setUGC_approved] =useState('')
   const[DOI,setDOI] =useState('')
   const[Descritption,setDescritption] =useState('')
   const [jl1, setJl1] = useState([]);
   const [loading, setLoading] = useState(false);
   const {id}=useParams();
   useEffect(() => {
    setLoading(true);
    axios
        .get(`http://localhost:5555/journal/${id}`)
        .then((response) => {
            setJl1(response.data.data);
            setLoading(false);
        })
        .catch((err) => {
            console.log(err);
            setLoading(false);
        });
}, []);

   const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`http://localhost:5555/journal/${id}`, {
        title_of_paper,
        ISSN_or_ISBN,
        year_of_pubication,
        faculty_name,
        title_of_journal,
        Journal_Name,
        page_no,
        vol_no,
        issue_no,
        Impact_factor,
        Number_of_Co_Authors,
        Type_of_author,
        UGC_approved,
        DOI,
        Descritption
    })
    console.log('Response:', response.data); 
    
    
    } catch (error) {
      console.error('Error:', error); // Log any errors for debugging
      if (error.response && error.response.data && error.response.data.message) {
        setErrorMessage(error.response.data.message);
      } else {
        setErrorMessage('An error occurred.');
      }
    }
  };



  
  return (
    <div className="App">
      <label className='daddy'>edit journal</label><br></br><br></br>
      <form onSubmit={handleSubmit}>
        
        <div className="form-group">
          <label htmlFor="P_title" className="form-label">Title of Paper</label>
          <input className="form-control" name="P_title" onChange={(e)=>setTitle_of_paper(e.target.value)} />
        </div>

        <div className="form-group">
          <label htmlFor="faculty" className="form-label">Faculty Name</label>
          <input className="form-control" name="faculty" onChange={(e)=>setFaculty_name(e.target.value)} />
        </div>

        <div className="form-group">
          <label htmlFor="J_title" className="form-label"> Title of Journal</label>
          <input className="form-control" name="J_title" onChange={(e)=>setTitle_of_journal(e.target.value)} />
        </div>

        <div className="form-group">
          <label htmlFor="year" className="form-label"> Year of Pubication</label>
          <input className="form-control" name="year" onChange={(e)=>setYear_of_pubication(e.target.value)} />
        </div>

        <div className="form-group">
          <label htmlFor="Type_Auth" className="form-label"> type of Authors</label>
          <input type='form-control' className="form-control" name="Type_Auth" onChange={(e)=>setType_of_author(e.target.value)} />
        </div>

        <div className="form-group">
          <label htmlFor="coAuth" className="form-label"> Number of Co-Authors</label>
          <input type='number' className="form-control" name="coAuth" onChange={(e)=>setNumber_of_Co_Authors(e.target.value)} />
        </div>

        <div className="form-group">
          <label htmlFor="issn_isbn" className="form-label">ISSN or ISBN</label>
          <input className="form-control" name="issn_isbn" onChange={(e)=>setISSN_or_ISBN(e.target.value)} />
        </div>

        <div className="form-group">
          <label htmlFor="J_name" className="form-label">Journal Name</label>
          <input className="form-control" name="J_name" onChange={(e)=>setJournal_Name(e.target.value)} />
        </div>

        <div className="form-group">
          <label htmlFor="pg_num" className="form-label">page number</label>
          <input type='number' className="form-control" name="pg_num" onChange={(e)=>setPage_no(e.target.value)} />
        </div>

        <div className="form-group">
          <label htmlFor="vol" className="form-label">Vol no</label>
          <input className="form-control" name="vol" onChange={(e)=>setVol_no(e.target.value)} />
        </div>

        <div className="form-group">
          <label htmlFor="ISSUEnum" className="form-label">Issue Number</label>
          <input className="form-control" name="ISSUEnum" onChange={(e)=>setIssue_no(e.target.value)} />
        </div>

        <div className="form-group">
          <label htmlFor="impFAC" className="form-label">Impact Factor</label>
          <input className="form-control" name="impFAC" onChange={(e)=>setImpact_factor(e.target.value)} />
        </div>

        

        <div className="form-group">
          <label htmlFor="ugc" className="form-label">UGC Approved</label>
          <input  className="form-control" name="ugc" onChange={(e)=>setUGC_approved(e.target.value)} />
        </div>

        <div className="form-group">
          <label htmlFor="doi" className="form-label">DOI</label>
          <input className="form-control" name="doi" onChange={(e)=>setDOI(e.target.value)} />
        </div>

        <div className="form-group">
          <label htmlFor="descrip" className="form-label"> Descritption</label>
          <input className="form-control" name="descrip" onChange={(e)=>setDescritption(e.target.value)} />
        </div>
        <div className="form-group">
          <button className="btn" type="submit" >Submit</button>
        </div>
      </form>
      {errorMessage && <div>{errorMessage}</div>}
    </div>
  );}


export default edit1;