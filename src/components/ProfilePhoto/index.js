import React, { Fragment, useState } from "react";
import PropTypes from "prop-types";
import { compose } from "recompose";
import { connect } from "react-redux";

import { withStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import Avatar from "@material-ui/core/Avatar";
import Hidden from "@material-ui/core/Hidden";

import ProgressBar from "../ProgressBar";
import CompleteProfile from "../CompleteProfile";
import avatarDefault from "./../../resources/avatar-user-default.png";
import { ProfilePhotoStyles, Root } from "./ProfilePhoto.styles";

function ProfilePhoto({ classes, hasAddressRegistered, photo }) {
  const [isModalOpen, setModal] = useState(false);
  const hasPhoto = !!photo
  const completePercent = Math.round(
    ((1 + hasAddressRegistered + hasPhoto) / 3) * 100
  );
  const hasCompleted = completePercent === 100;

  return (
    <Fragment>
      <Root avatar={photo}>
        <Hidden mdUp>
          <Avatar
            alt="Profile Photo"
            src={photo}
            className={classes.avatar}
          />
        </Hidden>
        <div className={classes.progress}>
          <div className={classes.progressBar}>
            <ProgressBar value={completePercent} />
          </div>
          <Typography
            variant="body2"
            className={classes.completeProfile}
            color="inherit"
            onClick={() => setModal(true)}
          >
            {hasCompleted ? 'VER PERFIL' : 'COMPLETAR PERFIL'}
          </Typography>
        </div>
      </Root>
      <CompleteProfile
        open={isModalOpen}
        onClose={() => setModal(false)}
        hasCompleted={hasCompleted}
        hasAddressRegistered={hasAddressRegistered}
        hasPhoto={hasPhoto}
      />
    </Fragment>
  );
}

export default compose(
  connect(({ auth }) => ({
    hasAddressRegistered: !!auth.user.enderecoCadastrado.endereco,
    photo: auth.user.foto
  })),
  withStyles(ProfilePhotoStyles)
)(ProfilePhoto);
