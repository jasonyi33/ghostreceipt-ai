"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import { ReceiptData } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

const styles = StyleSheet.create({
  page: {
    width: 226, // ~80mm at 72dpi
    paddingHorizontal: 12,
    paddingVertical: 16,
    fontFamily: "Courier",
    fontSize: 9,
    backgroundColor: "#FAFAF5",
  },
  storeName: {
    fontSize: 13,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 2,
    letterSpacing: 1,
  },
  storeInfo: {
    fontSize: 7,
    textAlign: "center",
    color: "#555",
    marginBottom: 1,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomStyle: "dashed",
    borderBottomColor: "#999",
    marginVertical: 6,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  itemName: {
    flex: 1,
    paddingRight: 4,
    fontSize: 8,
  },
  itemPrice: {
    fontSize: 8,
    textAlign: "right",
  },
  qtyDetail: {
    fontSize: 7,
    color: "#777",
    paddingLeft: 8,
    marginBottom: 2,
  },
  subtotalLabel: {
    fontSize: 8,
  },
  subtotalValue: {
    fontSize: 8,
    textAlign: "right",
  },
  taxLabel: {
    fontSize: 7,
    color: "#555",
  },
  taxValue: {
    fontSize: 7,
    color: "#555",
    textAlign: "right",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopStyle: "dashed",
    borderTopColor: "#999",
  },
  totalLabel: {
    fontSize: 11,
    fontWeight: "bold",
  },
  totalValue: {
    fontSize: 11,
    fontWeight: "bold",
    textAlign: "right",
  },
  paymentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 7,
  },
  authCode: {
    fontSize: 7,
    color: "#777",
  },
  receiptNumber: {
    textAlign: "center",
    fontSize: 7,
    color: "#777",
    marginVertical: 4,
  },
  dateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 7,
    color: "#555",
    marginBottom: 1,
  },
  cashier: {
    fontSize: 7,
    color: "#555",
  },
  barcode: {
    textAlign: "center",
    fontSize: 8,
    letterSpacing: 3,
    marginVertical: 6,
    color: "#555",
  },
  footer: {
    textAlign: "center",
    fontSize: 7,
    color: "#777",
    marginTop: 4,
  },
});

interface ReceiptPDFProps {
  data: ReceiptData;
}

export function ReceiptPDF({ data }: ReceiptPDFProps) {
  return (
    <Document>
      <Page size={{ width: 226, height: 600 }} style={styles.page}>
        {/* Store Header */}
        <Text style={styles.storeName}>{data.storeName}</Text>
        <Text style={styles.storeInfo}>{data.storeNumber}</Text>
        <Text style={styles.storeInfo}>{data.storeAddress}</Text>
        <Text style={styles.storeInfo}>{data.storePhone}</Text>

        <View style={styles.divider} />

        {/* Date/Time */}
        <View style={styles.dateRow}>
          <Text>{data.date}</Text>
          <Text>{data.time}</Text>
        </View>
        <Text style={styles.cashier}>{data.cashier}</Text>

        <View style={styles.divider} />

        {/* Items */}
        {data.items.map((item, i) => (
          <View key={i}>
            <View style={styles.row}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>
                {formatCurrency(item.totalPrice)}
              </Text>
            </View>
            {item.quantity > 1 && (
              <Text style={styles.qtyDetail}>
                {item.quantity} @ {formatCurrency(item.unitPrice)}
              </Text>
            )}
          </View>
        ))}

        <View style={styles.divider} />

        {/* Totals */}
        <View style={styles.row}>
          <Text style={styles.subtotalLabel}>SUBTOTAL</Text>
          <Text style={styles.subtotalValue}>
            {formatCurrency(data.subtotal)}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.taxLabel}>
            TAX ({(data.taxRate * 100).toFixed(2)}%)
          </Text>
          <Text style={styles.taxValue}>
            {formatCurrency(data.taxAmount)}
          </Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>TOTAL</Text>
          <Text style={styles.totalValue}>
            ${formatCurrency(data.total)}
          </Text>
        </View>

        <View style={styles.divider} />

        {/* Payment */}
        <View style={styles.paymentRow}>
          <Text>{data.paymentMethod}</Text>
          {data.cardLastFour ? (
            <Text>****{data.cardLastFour}</Text>
          ) : null}
        </View>
        {data.authCode ? (
          <Text style={styles.authCode}>AUTH: {data.authCode}</Text>
        ) : null}

        <View style={styles.divider} />

        {/* Receipt Number */}
        <Text style={styles.receiptNumber}>{data.receiptNumber}</Text>

        {/* Barcode text */}
        <Text style={styles.barcode}>{data.barcode}</Text>

        {/* Footer */}
        <Text style={styles.footer}>{data.footerMessage}</Text>
      </Page>
    </Document>
  );
}
