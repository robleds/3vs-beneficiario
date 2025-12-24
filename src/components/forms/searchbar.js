import React from "react";
import PlacesAutocomplete from "react-places-autocomplete";
import {
  FormGroup,
  FormControl,
  InputGroup,
  Button,
  Glyphicon
} from "react-bootstrap";
import "../../sass/autoplaces.scss";

const isObject = val => {
  return typeof val === "object" && val !== null;
};

export const classnames = (...args) => {
  const classes = [];
  args.forEach(arg => {
    if (typeof arg === "string") {
      classes.push(arg);
    } else if (isObject(arg)) {
      Object.keys(arg).forEach(key => {
        if (arg[key]) {
          classes.push(key);
        }
      });
    } else {
      throw new Error(
        "`classnames` only accepts string or object as arguments"
      );
    }
  });

  return classes.join(" ");
};

class SearchBar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      address: "",
      errorMessage: ""
    };
  }

  handleChange = address => {
    this.setState({
      address,
      errorMessage: ""
    });
  };

  handleSelect = selected => {
    this.setState({ address: selected }, () => {
      this.props.getLatLng(selected);
    });
  };

  handleCloseClick = () => {
    this.setState({
      address: ""
    });
  };

  handleError = (status, clearSuggestions) => {
    console.log("Error from Google Maps API", status); // eslint-disable-line no-console
    this.setState({ errorMessage: status }, () => {
      clearSuggestions();
    });
  };

  render() {
    const { address } = this.state;

    return (
      <div>
        <PlacesAutocomplete
          onChange={this.handleChange}
          value={address}
          onSelect={this.handleSelect}
          onError={this.handleError}
          shouldFetchSuggestions={address.length > 2}
          searchOptions={{
            componentRestrictions: { country: "br" }
          }}
        >
          {({ getInputProps, suggestions, getSuggestionItemProps }) => {
            return (
              <React.Fragment>
                <FormGroup
                  className="searchbar-container"
                  style={{ marginBottom: 0 }}
                >
                  <InputGroup>
                    <InputGroup.Button>
                      <Button className="btn-info" onClick={this.props.gps}>
                        <Glyphicon
                          glyph="screenshot"
                          style={{ fontSize: 16, top: 3 }}
                        />
                      </Button>
                    </InputGroup.Button>
                    <FormControl
                      {...getInputProps({
                        placeholder: "Bairro de preferência",
                        className: "searchbar-input"
                      })}
                    />
                    {this.state.address.length > 0 && (
                      <Glyphicon
                        className="searchbar-clear-button"
                        glyph="remove"
                        onClick={this.handleCloseClick}
                      />
                    )}
                  </InputGroup>
                </FormGroup>
                {suggestions.length > 0 && (
                  <div className="autocomplete-container">
                    {suggestions.map(suggestion => {
                      const className = classnames("suggestion-item", {
                        "suggestion-item--active": suggestion.active
                      });

                      return (
                        /* eslint-disable react/jsx-key */
                        <div
                          {...getSuggestionItemProps(suggestion, { className })}
                        >
                          <strong>
                            {suggestion.formattedSuggestion.mainText}
                          </strong>{" "}
                          <small>
                            {suggestion.formattedSuggestion.secondaryText}
                          </small>
                        </div>
                      );
                      /* eslint-enable react/jsx-key */
                    })}
                  </div>
                )}
              </React.Fragment>
            );
          }}
        </PlacesAutocomplete>
      </div>
    );
  }
}

export default SearchBar;
