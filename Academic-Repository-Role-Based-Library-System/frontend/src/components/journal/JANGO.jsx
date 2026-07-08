import '../Home.css';
import React, { useState,useEffect } from "react";
import Navbar from '../Navbar.jsx';
import Journal from './Journal.jsx';
import Add from '../adder/Add.jsx';

import {useNavigate} from 'react-router-dom';

import axios from 'axios'
import {AiOutlineEdit} from 'react-icons/ai'
import {BsInfoCircle} from 'react-icons/bs'
import {MdOutlineDelete} from 'react-icons/md'
function JANGO() {
    const [jl1, setJl1] = useState([]);
    const [loading, setLoading] = useState(false);
    
    const [filter, setFilter] = useState({
        title: '',
        faculty: '',
        year: ''
    });

    useEffect(() => {
        setLoading(true);
        axios
            .get("http://localhost:5555/journal")
            .then((response) => {
                setJl1(response.data.data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFilter({ ...filter, [name]: value });
    };
    
    const handleDelete = async (id) => {
        try {
             axios.delete(`http://localhost:5555/journal/${id}`);
             const response = await axios.get("http://localhost:5555/journal");
             setJl1(response.data.data);
            
           
        } catch (error) {
            console.error('Error:', error);
            
        }
    };


    const filterJournals = (jl1) => {
        const { title, faculty, year } = filter;
        return jl1.filter(jl => {
            const titleMatches = jl.title_of_paper.toLowerCase().includes(title.toLowerCase());
            const facultyMatches = jl.faculty_name.toLowerCase().includes(faculty.toLowerCase());
            const yearMatches = year === '' || jl.year_of_pubication.toString().includes(year);
            return titleMatches && facultyMatches && yearMatches;
        });
    };

    return (
        <>
            <div className='base'>
                <Navbar />
                <div className='square'>
                    <div className='search'>
                        <input
                            type='text'
                            className='textbox'
                            placeholder='title'
                            name='title'
                            value={filter.title}
                            onChange={handleInputChange}
                        />
                        <input
                            type='text'
                            className='textbox'
                            placeholder='faculty name'
                            name='faculty'
                            value={filter.faculty}
                            onChange={handleInputChange}
                        />
                        <input
                            type='text'
                            className='textbox'
                            placeholder='year'
                            name='year'
                            value={filter.year}
                            onChange={handleInputChange}
                        />
                    </div>
                    <div className='pad'>
                        {filterJournals(jl1).map((jl, index) => (
                            <Journal
                                key={index}
                                id={jl._id} 
                                title={jl.title_of_paper}
                                author={jl.faculty_name}
                                con_name={jl.Number_of_Co_Authors}
                                issn_isbn={jl.ISSN_or_ISBN}
                                year={jl.year_of_pubication}
                                onDelete={() => handleDelete(jl._id)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default JANGO;
