// api/src/controllers/payment.controller.ts

import { Request, Response } from 'express';
import * as monobankService from '../services/monobank.service'; // Убедись, что путь правильный

export const createPaymentInvoice = async (req: Request, res: Response) => {
    try {
        // Здесь вы получите данные с фронтенда: orderId, amount, description, redirectUrl, items.
        // В реальном приложении эти данные должны быть очень тщательно валидированы!
        const { orderId, amount, description, redirectUrl, items, customerEmail } = req.body;

        // Преобразование суммы в копейки (Монобанк работает с копейками)
        const amountInKopecks = Math.round(parseFloat(amount) * 100);

        // TODO: В реальном приложении:
        // 1. Сохраните информацию о заказе в вашей базе данных (если еще не сохранена).
        // 2. Установите начальный статус заказа, например, 'pending_payment'.
        // 3. Сохраните orderId, который будет уникальным идентификатором вашего заказа.

        const invoice = await monobankService.createMonobankInvoice(
            amountInKopecks,
            orderId,
            description,
            redirectUrl,
            items, // Передаем корзину товаров
            customerEmail // Передаем email, если есть
        );

        // Отправляем на фронтенд URL страницы оплаты Монобанка и ID инвойса.
        res.status(200).json({ paymentUrl: invoice.pageUrl, invoiceId: invoice.invoiceId });
    } catch (error: any) {
        console.error('Error in createPaymentInvoice:', error.message);
        res.status(500).json({ message: 'Failed to create payment invoice', error: error.message });
    }
};