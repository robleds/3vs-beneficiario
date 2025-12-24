import React, { useState, useRef, useEffect } from "react";
import { MethodPayment } from "../lightbox/methodPayment";
import SuccessPage, { Payment } from "../forms/payment";
import MultiStep from "../../lib/multistep";
import { Modal, Button } from "react-bootstrap";
import { clearState } from "../../lib/storage";

function OverdueAlert({ paymentStatus, authenticated, value }) {
  const isOverdue = authenticated && paymentStatus === 1;
  const isMembership = authenticated && paymentStatus === 2;
  const [modalProps, setModalProps] = useState({});
  const [showModal, setShowModal] = useState(false);

  function logout() {
    clearState();
    window.location.reload();
  }

  useEffect(() => {
    if (isOverdue || isMembership) {
      setShowModal(isOverdue || isMembership);
    }
  }, [isOverdue, isMembership]);

  const _multistep = useRef();

  const steps = [
    {
      title: "Método",
      component: (
        <MethodPayment
          nextStep={() => _multistep.current.nextStep()}
          changePropsModal={setModalProps}
        />
      )
    },
    {
      title: "Dados",
      component: (
        <Payment
          nextStep={() => _multistep.current.nextStep()}
          prevStep={() => _multistep.current.prevStep()}
          changePropsModal={setModalProps}
        />
      )
    },
    {
      title: "Confirmação",
      component: (
        <SuccessPage
          type={isOverdue ? "overdue" : "membership"}
          nextStep={() => _multistep.current.nextStep()}
          prevStep={() => _multistep.current.prevStep()}
          closeModal={() => setShowModal(false)}
          {...modalProps}
        />
      )
    }
  ];

  return (
    <Modal className="lightbox" show={showModal}>
      <MultiStep
        ref={_multistep}
        steps={steps}
        titleHeader={isOverdue ? "PAGAMENTO EM ATRASO" : "PAGAMENTO DE ADESÃO"}
        subtitleHeader={value}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          borderTop: "1px solid lightgray",
          margin: "0 16px",
          padding: "32px 0"
        }}
      >
        <Button style={{ width: 100 }} onClick={logout}>
          SAIR
        </Button>
      </div>
    </Modal>
  );
}

export default OverdueAlert;
