import express from 'express';
import upload from '../multer/multer.js';
import {fetchcomment ,addphoto, deletephoto, addimagereaction, fetchimage, removeimagereaction, changeimgseen, addcomment } from '../controllers/photos.js';

const photorouter = express.Router();

photorouter.post('/add', upload.single('image') , addphoto);
photorouter.post('/delete', deletephoto);
photorouter.post('/addreact', addimagereaction);
photorouter.get('/fetch', fetchimage);
photorouter.post('/remove', removeimagereaction);
photorouter.post('/changeseen', changeimgseen);
photorouter.post('/comment', addcomment);
photorouter.post('/fetchcmt', fetchcomment);

export default photorouter
