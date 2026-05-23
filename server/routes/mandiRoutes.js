import express from 'express';
import { mandiPrices } from '../controllers/mandiController.js';

const router = express.Router();

router.get('/prices', mandiPrices);

export default router;
