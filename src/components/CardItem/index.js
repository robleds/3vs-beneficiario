import React from "react";

import { withStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import Card from "@material-ui/core/Card";
import Divider from "@material-ui/core/Divider";
import Fab from "@material-ui/core/Fab";
import ReceiptIcon from "@material-ui/icons/Receipt";
import ReactPDF, { BlobProvider } from "@react-pdf/renderer";

import { Image } from "react-bootstrap";

import { styles } from "./CardItem.styles";
import { RowWrapper } from "../wrappers/RowWrapper";
import { ColumnWrapper } from "../wrappers/ColumnWrapper";
import AddressIcon from "../../resources/address.png";
import Receipt from "../PDFs/Receipt";
import ReceiptModel from "../PDFs/Receipt/ReceiptModel";

function CardItem({ classes, ...props }) {
  const {
    id,
    type,
    title,
    date,
    value,
    paymentStatus,
    paymentMethod,
    paymentCard,
    laboratory,
    pacient,
    address,
    startAddress
  } = props;
  function openGoogleMapsTab() {
    const url = encodeURI(
      // `https://www.google.com/maps?daddr=${laboratory} ${address}&saddr=${startAddress}` // GET THE CURRENT ADDRESS FILLED ON PROFILE
      "https://www.google.com/maps/dir/Current+Location/" + laboratory + ' ' + address // Get the route based on actual localization
    );
    window.open(url, "_blank");
  }
  const isPaymentAllowed = props.paymentStatusCode !== "3" ? false : true;
  return (
    <Card className={classes.root}>
      <RowWrapper className={classes.row}>
        <ColumnWrapper>
          <Typography variant="h5" className={classes.title}>
            {type}: {title}
          </Typography>
          <Typography className={classes.date}>{date}</Typography>
        </ColumnWrapper>

        <ColumnWrapper style={{ alignItems: "flex-end" }}>
          <Typography variant="h6" className={classes.value}>
            {value}
          </Typography>
          <Typography align="right">{paymentStatus}</Typography>
          {/* <Typography className={classes.paymentInfo}>
            {paymentMethod ? `${paymentMethod}: ` : ""}
            {paymentCard}
          </Typography> */}
        </ColumnWrapper>
      </RowWrapper>

      <div className={classes.contentSeparator}>
        <Typography>Paciente: {pacient}</Typography>
      </div>

      <Divider className={classes.divider} />

      <RowWrapper
        style={{
          alignItems: "center",
          position: "relative",
          justifyContent: "space-between"
        }}
      >
        <div
          onClick={openGoogleMapsTab}
          style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
        >
          <Image src={AddressIcon} height="32px" />
          <ColumnWrapper>
            <Typography className={classes.address}>{laboratory}</Typography>
            <Typography className={classes.address}>{address}</Typography>
          </ColumnWrapper>
        </div>

        {isPaymentAllowed && <BlobProvider document={<Receipt {...new ReceiptModel(props)} />}>
          {({ blob, url, loading, error }) => {
            return (
              <Fab
                color="primary"
                className={classes.editIconWrapper}
                onClick={() => window.open(url)}
              >
                <ReceiptIcon className={classes.editIcon} />
              </Fab>
            );
          }}
        </BlobProvider>}
      </RowWrapper>
    </Card>
  );
}

export default withStyles(styles)(CardItem);
