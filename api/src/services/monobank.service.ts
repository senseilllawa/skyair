// api/src/services/monobank.service.ts

import axios from 'axios'; // Для имитации внутреннего POST-запроса в заглушке вебхука

// Интерфейсы (они нужны, чтобы TypeScript понимал структуру данных)
export interface BasketItem {
    name: string;
    qty: number;
    sum: number; // in kopecks (price per unit)
    total: number; // in kopecks (qty * sum)
    // ... можно добавить другие поля, если они нужны для отображения в корзине Монобанка
}

interface CreateInvoiceResponse {
    invoiceId: string;
    pageUrl: string;
}

/**
 * Функция для создания инвойса Монобанка.
 * В режиме разработки (development) она будет действовать как заглушка.
 * В режиме продакшена (production) будет делать реальный запрос к API Монобанка.
 */
export const createMonobankInvoice = async (
    amountInKopecks: number,
    orderId: string, // Ваш уникальный ID заказа
    description: string,
    redirectUrl: string, // Куда Монобанк перенаправит пользователя после оплаты
    basketItems?: BasketItem[],
    customerEmail?: string // Для передачи в merchantPaymInfo (опционально)
): Promise<CreateInvoiceResponse> => {
    // Проверяем, какой режим: 'development' или 'production'
    if (process.env.NODE_ENV === 'development') {
        console.log("--- DEVELOPMENT MODE: Using Monobank Mock Invoice ---");
        // Если режим разработки, используем заглушку
        return createMonobankInvoiceMock(amountInKopecks, orderId, description, redirectUrl, basketItems);
    } else {
        // Если режим продакшена, используем реальный API Монобанка
        console.log("--- PRODUCTION MODE: Calling Real Monobank API ---");
        return callRealMonobankAPI(amountInKopecks, orderId, description, redirectUrl, basketItems, customerEmail);
    }
};

// =======================================================
// Реальная интеграция с Монобанком (для PRODUCTION)
// =======================================================
const callRealMonobankAPI = async (
    amountInKopecks: number,
    orderId: string,
    description: string,
    redirectUrl: string,
    basketItems?: BasketItem[],
    customerEmail?: string
): Promise<CreateInvoiceResponse> => {
    const MONOBANK_API_TOKEN = process.env.MONOBANK_API_TOKEN;
    const MONOBANK_WEBHOOK_URL = process.env.MONOBANK_WEBHOOK_URL;
    const MONOBANK_API_URL = 'https://api.monobank.ua/api/merchant/invoice/create'; // Боевой URL Монобанка

    if (!MONOBANK_TOKEN) {
        throw new Error('MONOBANK_API_TOKEN is not configured for production environment.');
    }
    if (!MONOBANK_WEBHOOK_URL) {
        throw new Error('MONOBANK_WEBHOOK_URL is not configured for production environment.');
    }

    const payload = {
        amount: amountInKopecks,
        ccy: 980, // UAH
        merchantPaymInfo: {
            reference: orderId,
            destination: description,
            basketOrder: basketItems,
            customerEmails: customerEmail ? [customerEmail] : undefined,
        },
        redirectUrl: redirectUrl,
        webHookUrl: MONOBANK_WEBHOOK_URL,
        validity: 86400, // 24 hours (24 * 60 * 60 seconds)
        paymentType: 'debit', // Обычная оплата
    };

    try {
        const response = await axios.post<CreateInvoiceResponse>(
            MONOBANK_API_URL,
            payload,
            {
                headers: {
                    'X-Token': MONOBANK_TOKEN,
                    'Content-Type': 'application/json',
                },
            }
        );
        return response.data;
    } catch (error: any) {
        console.error('Error creating Monobank invoice:', error.response?.data || error.message);
        throw new Error(`Failed to create Monobank invoice: ${error.response?.data?.errText || error.message}`);
    }
};

// =======================================================
// ЗАГЛУШКА ДЛЯ ТЕСТИРОВАНИЯ (для DEVELOPMENT)
// =======================================================
const createMonobankInvoiceMock = async (
    amountInKopecks: number,
    orderId: string,
    description: string,
    redirectUrl: string,
    basketItems?: BasketItem[]
): Promise<CreateInvoiceResponse> => {
    // Генерируем уникальный ID для инвойса-заглушки
    const fakeInvoiceId = `mock_invoice_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

    // Генерируем URL, который будет имитировать страницу оплаты.
    // Он будет просто перенаправлять пользователя обратно на ваш redirectUrl
    // с параметрами, имитирующими успешную оплату.
    // Для тестирования сценария НЕУДАЧНОЙ оплаты, можете изменить 'success' на 'failure'
    const mockPaymentPageUrl = `${redirectUrl}?monobank_status=success&invoiceId=${fakeInvoiceId}&orderId=${orderId}&amount=${amountInKopecks}&description=${encodeURIComponent(description)}`;

    // Для более сложной заглушки, которая имитирует страницу оплаты,
    // вы могли бы сделать так:
    // const mockPaymentPageUrl = `http://localhost:3000/debug/mock-monobank-page?invoiceId=${fakeInvoiceId}&orderId=${orderId}&amount=${amountInKopecks}&redirectUrl=${encodeURIComponent(redirectUrl)}`;
    // Тогда бы вам пришлось создать этот роут '/debug/mock-monobank-page'
    // в вашем бэкенде, который бы возвращал HTML с кнопками "Оплатить" / "Отмена",
    // и по нажатию на них отправлял бы POST-запрос на ваш вебхук.
    // Но для начала, простой редирект с параметрами - достаточно.

    // Имитируем отправку вебхука сразу же, после "создания" инвойса
    // чтобы проверить логику обработки вебхуков
    triggerMonobankWebhookMock(fakeInvoiceId, orderId, 'success', amountInKopecks);
    // Вы также можете здесь же имитировать "pending" статус, а через некоторое время "success"
    // Но для начала, просто сразу "success"

    return {
        invoiceId: fakeInvoiceId,
        pageUrl: mockPaymentPageUrl,
    };
};

/**
 * Вспомогательная функция для имитации отправки вебхука Монобанка.
 * Используется только для тестирования.
 */
const triggerMonobankWebhookMock = async (invoiceId: string, orderId: string, status: 'success' | 'failure' | 'processing', amount: number) => {
    const MONOBANK_WEBHOOK_URL_FOR_MOCK = process.env.MONOBANK_WEBHOOK_URL || 'http://localhost:3000/api/monobank/webhook';

    // Задержка, чтобы имитировать реальную задержку вебхука
    await new Promise(resolve => setTimeout(resolve, 1000)); // Задержка 1 секунда

    const payload = {
        invoiceId: invoiceId,
        status: status,
        merchantPaymInfo: {
            reference: orderId,
            destination: `Mock Payment for Order ${orderId}`,
        },
        amount: amount,
        ccy: 980,
        modifiedDate: Date.now(), // Важно для отслеживания последних статусов
        // ... другие поля, которые могут быть в реальном вебхуке
    };

    try {
        console.log(`--- MOCK: Sending webhook for invoice ${invoiceId} with status ${status} ---`);
        await axios.post(MONOBANK_WEBHOOK_URL_FOR_MOCK, payload);
        console.log(`--- MOCK: Webhook sent successfully for ${invoiceId} ---`);
    } catch (error: any) {
        console.error('--- MOCK: Failed to send webhook ---', error.response?.data || error.message);
    }
};