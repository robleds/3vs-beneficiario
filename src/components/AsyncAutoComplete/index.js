import React from "react";
import isArray from 'lodash/isArray';
import AsyncSelect from "react-select/async";

function AsyncAutoComplete({ loadOptions, ...props }) {
  async function handleLoad(input) {
    const options = await loadOptions(input)  
    if (!isArray(options)) return []

    return options;
  }

  return <AsyncSelect cacheOptions loadOptions={handleLoad} {...props} styles={{ container: (provided) => ({ ...provided, zIndex: 2 }) }} />;
}

export default AsyncAutoComplete;
