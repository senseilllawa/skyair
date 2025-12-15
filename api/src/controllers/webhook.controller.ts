// api/src/controllers/webhook.controller.ts

import { Request, Response } from 'express';
// import crypto from 'crypto'; // Если будешь верифицировать подпись в продакшене

export const handleMonobankWebhook = async (req: Request, res: Response) => {
    try {
        // --- ВАЖНО: Верификация подписи вебхука (для продакшена) ---
        // В реальном приложении, здесь нужно верифицировать, что запрос действительно пришел от Монобанка.
        // Для этого Монобанк отправляет заголовок 'X-Token' с HMAC-SHA256 подписью тела запроса,
        // используя ваш API-токен как секретный ключ.
        // Пример (закомментирован):
        /*
        const signature = req.headers['x-token'] as string;
        const rawBody = JSON.stringify(req.body); // Важно использовать сырое тело запроса для подсчета HMAC
        const secretKey = process.env.MONOBANK_API_TOKEN; // Ваш боевой API токен

        if (!secretKey) {
            console.error('MONOBANK_API_TOKEN is not set, cannot verify webhook signature.');
            return res.status(500).send('Webhook configuration error.');
        }

        const hmac = crypto.createHmac('sha256', secretKey);
        const calculatedSignature = hmac.update(rawBody).digest('base64');

        if (calculatedSignature !== signature) {
            console.warn('Monobank Webhook: Invalid signature. Request denied.');
            return res.status(403).send('Invalid signature');
        }
        */
        // -----------------------------------------------------------

        const paymentData = req.body;
        const { invoiceId, status, merchantPaymInfo, modifiedDate } = paymentData;
        const orderId = merchantPaymInfo?.reference; // Используем optional chaining на случай, если merchantPaymInfo нет

        console.log(`\n--- RECEIVED MONOBANK WEBHOOK ---`);
        console.log(`Invoice ID: ${invoiceId}`);
        console.log(`Order ID (reference): ${orderId}`);
        console.log(`Status: ${status}`);
        console.log(`Modified Date: ${new Date(modifiedDate).toISOString()}`);
        console.log(`Full payload:`, paymentData);
        console.log(`----------------------------------\n`);

        // --- Логика обработки статусов ---
        // В реальном приложении:
        // 1. Найдите соответствующий заказ в вашей БД по orderId.
        // 2. Сравните `modifiedDate` из вебхука с `lastStatusUpdateTime` вашего заказа.
        //    Обновляйте статус только если `modifiedDate` из вебхука новее.
        // 3. Обновите статус заказа в БД.
        // 4. Если `status === 'success'`:
        //    - Отметьте заказ как оплаченный.
        //    - Запустите процесс выдачи билета/ваучера (например, вызов Amadeus API для выписки, генерация PDF, отправка email).
        // 5. Если `status === 'failure'` или `status === 'expired'`:
        //    - Отметьте заказ как неудавшийся/отмененный.
        //    - Возможно, уведомите пользователя.

        switch (status) {
            case 'success':
                console.log(`[${orderId}] Payment SUCCESS. Initiating ticket/voucher delivery.`);
                // Здесь вызовите ваш сервис для выдачи билета/ваучера
                // 예를 들어, userService.issueTicket(orderId);
                break;
            case 'failure':
                console.log(`[${orderId}] Payment FAILED. Informing customer.`);
                // Обработка неуспешной оплаты
                break;
            case 'processing':
                console.log(`[${orderId}] Payment IN PROCESSING.`);
                // Обновление статуса в БД
                break;
            case 'created':
                console.log(`[${orderId}] Invoice CREATED. Awaiting payment.`);
                break;
            case 'expired':
                console.log(`[${orderId}] Invoice EXPIRED. Order cancelled.`);
                break;
            case 'reversal':
                console.log(`[${orderId}] Payment REVERSAL (refund/chargeback).`);
                // Обработка возврата средств
                break;
            default:
                console.log(`[${orderId}] Unhandled Monobank Webhook status: ${status}`);
        }

        // --- Всегда отвечайте 200 OK, чтобы Монобанк не переотправлял вебхук ---
        res.status(200).send('OK');

    } catch (error: any) {
        console.error('Error handling Monobank webhook:', error.message);
        // Не отправляйте 500 ошибку в ответ Монобанку, иначе он будет повторять запрос.
        // Лучше залогировать ошибку и ответить 200, а разбираться отдельно.
        res.status(200).send('Error processed, but received OK to prevent retries.');
    }
};