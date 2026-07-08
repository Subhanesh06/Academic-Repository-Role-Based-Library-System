import express from 'express';
import { Jinfo } from '../models/journal_info.js';

const router = express.Router();

// Route for Save a new Book
router.post('/journal', async (request, response) => {
  try {
    if (
      !request.body.title_of_journal ||
      !request.body.ISSN_or_ISBN ||
      !request.body.year_of_pubication
    ) 
    {
      return response.status(400).send({
        message: 'Send all required fields: title, author, publishYear',
      });
    }
    const J_L = {
      title_of_paper: request.body.title_of_paper,
      ISSN_or_ISBN: request.body.ISSN_or_ISBN,
      year_of_pubication: request.body.year_of_pubication,
      faculty_name:request.body.faculty_name,
      title_of_journal:request.body.title_of_journal,
      Journal_Name:request.body.Journal_Name,
      page_no:request.body.page_no,
      vol_no:request.body.vol_no,
      issue_no:request.body.issue_no,
      Impact_factor:request.body.Impact_factor,
      Number_of_Co_Authors:request.body.Number_of_Co_Authors,
      Type_of_author:request.body.Type_of_author,
      UGC_approved:request.body.UGC_approved,
      DOI:request.body.DOI,
      Descritption:request.body.Descritption,
      

    };

    const jl = await Jinfo.create(J_L);
    

    
    
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

// Route for Get All Books from databases
router.get('/journal', async (request, response) => {
  try {
    const jls = await Jinfo.find({});

    return response.status(200).json({
      count: jls.length,
      data: jls,
    });
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

// Route for Get One Book from database by id
router.get(`/journal/:id`, async (request, response) => {
  try {
    const { id } = request.params;

    const jl = await Jinfo.findById(id);

    return response.status(200).json(jl);
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

// Route for Update a Book
router.put(`/journal/:id`, async (request, response) => {
  try {
    if (
      !request.body.title_of_journal ||
      !request.body.ISSN_or_ISBN ||
      !request.body.year_of_pubication
    ) {
      return response.status(400).send({
        message: 'Send all required fields: title, author, publishYear',
      });
    }

    const { id } = request.params;

    const result = await Jinfo.findByIdAndUpdate(id, request.body);

    if (!result) {
      return response.status(404).json({ message: 'journal  not found' });
    }

    return response.status(200).send({ message: 'journal updated successfully' });
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

// Route for Delete a book
router.delete(`/journal/:id`, async (request, response) => {
  try {
    const { id } = request.params;

    const result = await Jinfo.findByIdAndDelete(id);

    if (!result) {
      return response.status(404).json({ message: 'journal not found' });
    }

    return response.status(200).send({ message: 'journal deleted successfully' });
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

export default router;