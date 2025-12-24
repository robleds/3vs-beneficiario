import React, { Component } from 'react'

import { API } from '@doctorweb/endpoints'

const API_URL = 'https://jsonplaceholder.typicode.com/'
const server = new API(API_URL)

const Suggestions = props => {
    const options = props.results.map(r => (
      <div key={r.id}>
        {r.name}
      </div>
    ))
    
    return (
        <div className="wrapper-search-results">
            {options}
            {props.results.length == 0 && <div className="loader-container">ENCONTRANDO RESULTADOS <div class="loader"></div></div>}
        </div>
    )
}

class Search extends Component {
    state = {
        query: '',
        results: []
    }

    handleSubmit = () => {
        server.get('users')
        .then(data => {
            this.setState({
                results: data // MusicGraph returns an object named data, 
                                    // as does axios. So... data.data                             
            })
        })
    }

  handleInputChange = () => {
    this.setState({
      query: this.search.value
    }, () => {
      if (this.state.query && this.state.query.length > 1) {
          this.handleSubmit()
      } else if (!this.state.query) {
        this.setState({
            results: []
        })
      }
    })
  }

  toggleVisibilityBgOpacity() {
        // FIXME: Essa função não é testável.
        document.getElementsByClassName('bg-modal')[0].classList.toggle('open');
        document.getElementsByClassName('form-search')[0].classList.toggle('open');
    }

  render() {
    return (
      <form className="form-search">
        <input
            type="text"
            placeholder="&#xF002;   Pesquisar"
            className="form-control"
            ref={input => this.search = input}
            onChange={this.handleInputChange}
            onFocus={this.toggleVisibilityBgOpacity}
            onBlur={this.toggleVisibilityBgOpacity}
        />

        {this.state.query && <Suggestions results={this.state.results} />}
      </form>
    )
  }
}

export default Search