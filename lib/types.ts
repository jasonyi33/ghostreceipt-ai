export interface ReceiptItem {
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface ReceiptData {
  storeName: string;
  storeNumber: string;
  storeAddress: string;
  storePhone: string;
  items: ReceiptItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  total: number;
  paymentMethod: string;
  cardLastFour: string;
  authCode: string;
  date: string;
  time: string;
  receiptNumber: string;
  cashier: string;
  barcode: string;
  footerMessage: string;
}
