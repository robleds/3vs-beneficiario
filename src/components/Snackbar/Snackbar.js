import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'recompose';
import classNames from 'classnames';
import values from 'lodash/values';

import { withStyles } from '@material-ui/core/styles';
import withWidth, { isWidthUp } from '@material-ui/core/withWidth';
import Typography from '@material-ui/core/Typography';
import MUISnackbar from '@material-ui/core/Snackbar';
import MUISnackbarContent from '@material-ui/core/SnackbarContent';

import { MessageWrapper, IconButton, CloseIcon, snackbarIconStyles } from './Snackbar.styles';
import { getVariantIcon, snackbarVariants, snackbarVariantStyles } from './snackbarVariants';

const Snackbar = ({ classes, open, message, variant, closeSnackbar, width, ...other }) => {
  const Icon = getVariantIcon(variant);

  const handleClose = (event, reason) => {
    // if (reason === 'clickaway') return;

    closeSnackbar();
  };

  const direction = isWidthUp('sm', width) ? 'left' : 'up';
  const vertical = isWidthUp('sm', width) ? 'top' : 'bottom'

  return (
    <MUISnackbar
      open={open}
      onClose={handleClose}
      autoHideDuration={6000}
      className={classes.root}
      TransitionProps={{ direction }}
      anchorOrigin={{
        vertical,
        horizontal: 'right',
      }}
      disableWindowBlurListener
    >
      <MUISnackbarContent
        className={classNames(classes.snackbarContent, classes[variant])}
        aria-describedby="client-snackbar"
        message={
          <MessageWrapper>
            <Icon style={snackbarIconStyles} />
            <Typography color="inherit">{message}</Typography>
          </MessageWrapper>
        }
        action={[
          <IconButton key="close" aria-label="Close" onClick={handleClose}>
            <CloseIcon />
          </IconButton>,
        ]}
        {...other}
      />
    </MUISnackbar>
  );
};

Snackbar.propTypes = {
  open: PropTypes.bool.isRequired,
  message: PropTypes.node.isRequired,
  closeSnackbar: PropTypes.func.isRequired,
  variant: PropTypes.oneOf(values(snackbarVariants)),
};

Snackbar.defaultProps = {
  variant: snackbarVariants.common,
};

export default compose(
  withWidth(),
  withStyles(snackbarVariantStyles),
)(Snackbar);
