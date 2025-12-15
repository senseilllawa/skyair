// api/src/routes/webhook.routes.ts

import express from 'express';
import * as webhookController from '../controllers/webhook.controller'; // Убедись, что путь правильный

const router = express.Router();

// Важно: Монобанк отправляет POST-запросы с JSON-телом.
// Этот маршрут должен быть доступен извне и совпадать с MONOBANK_WEBHOOK_URL.
router.post('/monobank/webhook', webhookController.handleMonobankWebhook);

export default router;