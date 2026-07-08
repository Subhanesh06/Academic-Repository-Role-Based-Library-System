import PropTypes from 'prop-types';
import '../JJ.css';
import * as React from "react";
import { AiOutlineEdit } from 'react-icons/ai';
import { Link } from 'react-router-dom';
import { MdOutlineDelete } from 'react-icons/md';

function Journal(props) {
    return (
        <>
            <a href={props.DOI} target='_blank' className='DOI'>
                <div className='journal'>
                    <div className='filers'><d className='text'>faculty name:<br></br> <b>{props.author}</b></d></div>
                    <div className='filers'><d className='text'>Title of paper:<br></br> <b>{props.title}</b></d></div>
                    <div className='filers'><d className='text'>Conference name:<br></br><b>{props.con_name}</b></d></div>
                    <div className='filers'><d className='text'>ISSN/ISBN:<br></br><b>{props.issn_isbn}</b></d></div>
                    <div className='filers'><d className='text'>Year of submission:<br></br> <b>{props.year}</b></d></div>
                    <div className='edit-delete-icons'>
                <Link to={`/edit/${props.id}`}>
                    <AiOutlineEdit />
                </Link>
                    <MdOutlineDelete onClick={props.onDelete} />
            </div>
        
                </div>
            </a>
        </>
    );
}

Journal.propTypes = {
    id: PropTypes.string.isRequired,
    onDelete: PropTypes.func.isRequired,
    title: PropTypes.string,
    year: PropTypes.number,
    author: PropTypes.string,
    con_name: PropTypes.string,
    issn_isbn: PropTypes.string,
    DOI: PropTypes.string,
};



export default Journal;
