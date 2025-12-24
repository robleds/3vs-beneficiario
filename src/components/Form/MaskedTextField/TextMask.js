import React from 'react';
import PropTypes from 'prop-types';
import MaskedInput from 'react-text-mask';

const TextMask = ({ inputRef, mask, placeholderChar, ...other }) => {
  return (
    <MaskedInput
      {...other}
      ref={ref => {
        inputRef(ref ? ref.inputElement : null);
      }}
      mask={mask}
      placeholderChar={placeholderChar}
      guide={false}
    />
  );
};

TextMask.propTypes = {
  inputRef: PropTypes.func.isRequired,
  mask: PropTypes.array.isRequired,
  placeholderChar: PropTypes.string.isRequired,
};

export default TextMask;
