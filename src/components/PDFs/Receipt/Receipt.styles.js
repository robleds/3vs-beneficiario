import { StyleSheet } from "@react-pdf/renderer";

export const ReceiptStyles = StyleSheet.create({
  mainContent: {
    width: '75%',
    margin: '60px auto',
    fontSize: 10,
  },
  titleRow: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    margin: '20px 0',
  },
  image: {
    width: 70,
  },
  title: {
    fontSize: 12,
    fontWeight: 900,
  },
  table: {
    fontSize: 8,
    borderTop: '1px solid black',
    borderBottom: '1px solid black',
  },
  tableHeader: {
    borderTop: '1px solid black',
    borderBottom: '1px solid black',
  },
  tableRow: {
    display: 'flex',
    flexDirection: 'row',
  },
  subtitle: {
    fontWeight: 900,
  },
  preparoContent: {
    fontSize: 9,
    marginVertical: 20,
  },
  paymentContent: {
    fontSize: 9,
    marginVertical: 20,
  }
});
