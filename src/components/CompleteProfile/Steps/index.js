import React from "react";
import PropTypes from "prop-types";

import { withStyles } from "@material-ui/core/styles";
import Stepper from "@material-ui/core/Stepper";
import Step from "@material-ui/core/Step";
import StepLabel from "@material-ui/core/StepLabel";
import StepContent from "@material-ui/core/StepContent";
import Button from "@material-ui/core/Button";
import Typography from "@material-ui/core/Typography";

import { CompleteProfileSteps } from "./steps";

const styles = theme => ({
  root: {
    width: "90%"
  },
  button: {
    marginTop: theme.spacing.unit,
    marginRight: theme.spacing.unit
  },
  actionsContainer: {
    marginBottom: theme.spacing.unit * 2
  },
  resetContainer: {
    padding: theme.spacing.unit * 3
  }
});

class Steps extends React.Component {
  state = {
    activeStep: 0
  };

  handleNext = () => {
    this.setState(state => ({
      activeStep: state.activeStep + 1
    }));
  };

  handleBack = () => {
    this.setState(state => ({
      activeStep: state.activeStep - 1
    }));
  };

  render() {
    const { classes, hasCompleted, hasAddressRegistered, hasPhoto } = this.props;
    const { activeStep } = this.state;

    const neededSteps = {
      address: !hasAddressRegistered || true,
      photo: !hasPhoto || true
    };

    const steps = CompleteProfileSteps(neededSteps);

    return (
      <div className={classes.root}>
        <Stepper activeStep={activeStep} orientation="vertical">
          {steps.map(({ label, Content }, index) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
              <StepContent>
                <Content nextStep={this.handleNext}>
                <div className={classes.actionsContainer}>
                  <Button
                    disabled={activeStep === 0}
                    onClick={this.handleBack}
                    className={classes.button}
                  >
                    Voltar
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    className={classes.button}
                  >
                    {activeStep === steps.length - 1
                      ? "Completar perfil"
                      : "Continuar"}
                  </Button>
                </div>
                </Content>
              </StepContent>
            </Step>
          ))}
        </Stepper>
      </div>
    );
  }
}

Steps.propTypes = {
  classes: PropTypes.object
};

export default withStyles(styles)(Steps);
