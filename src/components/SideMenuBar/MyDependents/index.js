import React, { useState } from "react";

import { withStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import IconButton from "@material-ui/core/IconButton";
import AddIcon from "@material-ui/icons/Add";
import DeleteIcon from "@material-ui/icons/Delete";

import { ColumnWrapper } from "../../wrappers/ColumnWrapper";
import { RowWrapper } from "../../wrappers/RowWrapper";
import { startCase } from "../../../lib/string";
import { MyDependentsStyles } from "./MyDependents.styles";
import AddDependentForm from "../../../pages/newDashboard/AddDependentForm";
import ConfirmUnregisterDependent from "../../../pages/newDashboard/ConfirmUnregisterDependent";

function MyDependents({ classes, dependents }) {
  const maxDependents = 3;
  const [isAddModalOpen, setAddModal] = useState(false);
  const [isUnregisterModalOpen, setUnregisterModal] = useState(false);
  const [dependent, setDependent] = useState({});

  function handleNotRegisteredModal() {
    setAddModal(!isAddModalOpen);
  }
  function handleConfirmUnregisterModal(dependent = {}) {
    setDependent(dependent);
    setUnregisterModal(!isUnregisterModalOpen);
  }

  function InfoRow({ text, Icon, onClick }) {
    return (
      <RowWrapper
        style={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <Typography variant="subtitle2" gutterBottom>
          {text}
        </Typography>

        <IconButton className={classes.button} onClick={onClick}>
          <Icon fontSize="small" />
        </IconButton>
      </RowWrapper>
    );
  }

  function Dependent({ dependent }) {
    return (
      <InfoRow
        text={startCase(dependent.nome)}
        Icon={DeleteIcon}
        onClick={() => handleConfirmUnregisterModal(dependent)}
      />
    );
  }
  function DependentList() {
    return dependents.map(d => <Dependent key={d.id} dependent={d} />);
  }
  function NotRegistered({ onClick }) {
    return (
      <InfoRow text="Adicione um dependente" Icon={AddIcon} onClick={onClick} />
    );
  }
  function NotRegisteredList() {
    return Array.apply(null, Array(maxDependents - dependents.length)).map(
      () => (
        <NotRegistered key={Math.random()} onClick={handleNotRegisteredModal} />
      )
    );
  }

  return (
    <ColumnWrapper className={classes.root}>
      <Typography
        variant="subtitle1"
        className={classes.subtitle}
        onClick={() => {}}
      >
        {/* Meus Dependentes */}
      </Typography>

      <div className={classes.table}>
        {DependentList()}
        {NotRegisteredList()}
      </div>

      <AddDependentForm
        open={isAddModalOpen}
        onClose={handleNotRegisteredModal}
      />
      <ConfirmUnregisterDependent
        open={isUnregisterModalOpen}
        onClose={handleConfirmUnregisterModal}
        dependent={dependent}
      />
    </ColumnWrapper>
  );
}

export default withStyles(MyDependentsStyles)(MyDependents);
