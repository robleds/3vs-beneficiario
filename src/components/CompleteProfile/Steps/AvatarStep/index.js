import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import AvatarEditor from "react-avatar-editor";
import Button from "@material-ui/core/Button";
import IconButton from "@material-ui/core/IconButton";
import DeleteIcon from "@material-ui/icons/Delete";

import DefaultAvatar from "../../../../resources/avatar-user-default.png";
import { updatePhoto } from "../../../../actions/a_auth";
import { openSnackbarError } from "../../../../actions/a_app";
import { getImageFromUrl } from "../../../../lib/url";
import palette from "../../../../theme/defaultTheme/palette";

function AvatarStep({
  classes,
  children,
  nextStep,
  photo,
  updatePhoto,
  openSnackbarError
}) {
  const maxImageSize = 1000000 * 2; // 2mb
  const [avatar, setAvatar] = useState(DefaultAvatar);
  const [scale, setScale] = useState(1);
  const [rotate, setRotate] = useState(0);
  const [bigSizeError, setBigSizeError] = useState(false);
  const editor = useRef(null);

  useEffect(() => {
    if (photo) getImageFromUrl(photo).then(d => setAvatar(d));
  }, []);

  function handleChange(e) {
    setBigSizeError(false);
    const image = e.target.files[0];
    if (image.size > maxImageSize) {
      setBigSizeError(true);
    } else {
      setAvatar(image);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (avatar === DefaultAvatar) return openSnackbarError("Escolha um avatar");
    if (editor) {
      const canvas = editor.current.getImage();
      canvas.toBlob(async b => {
        const resp = await updatePhoto(b);
        nextStep();
      });
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <AvatarEditor
        ref={editor}
        image={avatar}
        width={256}
        height={256}
        border={50}
        borderRadius={128}
        scale={parseFloat(scale)}
        rotate={parseFloat(rotate)}
      />
      <p
        style={{
          margin: 0,
          color: bigSizeError ? "red" : "black"
        }}
      >
        * Tamanho da imagem não pode ser maior que 2mb
      </p>
      <div style={{ display: "flex", alignItems: "center" }}>
        <input
          type="file"
          id="avatar"
          accept="image/*"
          onChange={handleChange}
        />
        <IconButton
          aria-label="Delete"
          onClick={() => setAvatar(DefaultAvatar)}
          style={{ color: "red" }}
        >
          <DeleteIcon fontSize="small" />
        </IconButton>
      </div>
      <div style={{ display: "flex" }}>
        Zoom
        <input
          name="zoom"
          type="range"
          onChange={e => setScale(e.target.value)}
          min="1"
          max="2"
          step="0.01"
          defaultValue="1"
          style={{ width: "210px" }}
        />
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          margin: "8px 0"
        }}
      >
        Rotacionar
        <Button
          type="button"
          size="small"
          style={{
            backgroundColor: palette.primary.light,
            color: palette.white,
            marginLeft: 4
          }}
          variant="contained"
          onClick={() => setRotate(rotate - 90)}
        >
          Esquerda
        </Button>
        <Button
          type="button"
          size="small"
          style={{
            backgroundColor: palette.primary.light,
            color: palette.white,
            marginLeft: 4
          }}
          variant="contained"
          onClick={() => setRotate(rotate + 90)}
        >
          Direita
        </Button>
      </div>
      {children}
    </form>
  );
}

export default connect(
  ({ auth }) => ({
    photo: auth.user.foto
  }),
  { updatePhoto, openSnackbarError }
)(AvatarStep);
