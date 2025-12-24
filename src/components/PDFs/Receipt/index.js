import React from "react";
import {
  Page,
  Text,
  Image,
  View,
  Document,
  PDFViewer
} from "@react-pdf/renderer";

import AppLogo from "../../../resources/3vs-logo.png";

import DocumentMetadata from "./ReceiptMetadata";
import { ReceiptStyles } from "./Receipt.styles";

import receipt from "../../../fixtures/receipt.json";

const styles = ReceiptStyles;

const padding = 4;
const flexOne = { flex: 2, padding };
const flexTwo = { flex: 3, padding };
const flex = { flex: 1, padding };
const purple = { backgroundColor: "#e2d3ed" };
const yellow = { backgroundColor: "#eae7d5" };

// Create Document Component
function Receipt(props) {
  console.log('props', props.preparo);
  function renderItems() {
    return props.scheduleServices.map((service, i) => (
      <View style={[styles.tableRow, i % 2 === 0 && purple]} key={service.name}>
        <Text style={flexTwo}>{service.name}</Text>
        <Text style={flex}>
          {service.date}
          {service.time}
        </Text>
        <Text style={flex}>{service.doctor}</Text>
        <Text style={flex}>{service.value}</Text>
      </View>
    ));
  }

  return (
    <Document {...DocumentMetadata}>
      <Page size="A4">
        <View style={styles.mainContent}>
          <View style={styles.titleRow}>
            <Image style={styles.image} src={AppLogo} cache />
            <Text style={styles.title}>
              Comprovante de Agendamento e Pagamento de Consultas/Exames
            </Text>
          </View>

          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <Text style={[styles.subtitle, flexOne]}>Paciente</Text>
                <Text style={flexTwo}>{props.pacient}</Text>
                <Text style={flex} />
                <Text style={flex} />
                <Text style={flex} />
              </View>
            </View>

            <View style={[styles.tableRow, purple]}>
              <Text style={[styles.subtitle, flexOne]}>
                Local de Agendamento
              </Text>
              <Text style={flexTwo}>{props.local}</Text>
              <Text style={flex} />
              <Text style={flex} />
              <Text style={flex} />
            </View>

            <View style={styles.tableRow}>
              <Text style={flexOne} />
              <Text style={flexTwo} />
              <Text style={[styles.subtitle, flex]}>Data/Hora</Text>
              <Text style={[styles.subtitle, flex]}>Médico</Text>
              <Text style={[styles.subtitle, flex]}>Valor</Text>
            </View>

            <View style={[styles.tableRow]}>
              <View
                style={[
                  flexOne,
                  purple,
                  {
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center"
                  }
                ]}
              >
                <Text style={[styles.subtitle]}>Serviços Agendados</Text>
              </View>
              <View style={{ flex: 6.5 }}>{renderItems()}</View>
            </View>

            <View style={[styles.tableRow, purple]}>
              <Text style={flexOne} />
              <Text style={flexTwo} />
              <Text style={[styles.subtitle, flex, yellow]}>TOTAL</Text>
              <Text style={[flex, yellow]} />
              <Text style={[styles.subtitle, flex, yellow]}>{props.total}</Text>
            </View>
          </View>

          <View style={styles.preparoContent}>
            <Text>PREPARO, LEIA COM ATENÇÃO:</Text>
            <Text>
              {props.preparo}
            </Text>
          </View>

          <View style={styles.paymentContent}>
            <Text>Pagamento com {props.paymentMethod}</Text>
            <Text>
              {props.paymentId
                ? `Identificador de pagamento: ${props.paymentId}`
                : ""}
            </Text>
          </View>

        </View>
      </Page>
    </Document>
  );
}

export default Receipt;
