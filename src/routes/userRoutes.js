import express from 'express';
import { createUser, deleteUser, getAllUsers, getUserById, updateUser } from '../controllers/userControllers.js';
import validateUserInput from '../middlewares/inputValidator.js';

const router = express.Router();



router.post('/user',validateUserInput, createUser);
router.get('/users',getAllUsers);
router.get('/user/:id',getUserById);
router.put('/user/:id',validateUserInput,updateUser);
router.delete('/user/:id',deleteUser);

export default router;  

