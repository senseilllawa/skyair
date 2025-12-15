// api/src/routes/payment.routes.ts

import express from 'express';
import * as paymentController from '../controllers/payment.controller'; // Убедись, что путь правильный

const router = express.Router();

router.post('/create-invoice', paymentController.createPaymentInvoice);

export default router;