import express from 'express';
import { addletter, fetchletter, deleteletter, addlikes, removelikes} from '../controllers/letter.js';

const letterrouter = express.Router();

letterrouter.post('/add', addletter);
letterrouter.get('/fetch', fetchletter);
letterrouter.post('/delete', deleteletter);
letterrouter.post('/addlikes', addlikes);
letterrouter.post('/remove', removelikes);

export default letterrouter;