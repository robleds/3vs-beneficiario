import React from 'react';
import PropTypes from 'prop-types';
import { Col, Image, Media, Panel, Row, Button, Glyphicon } from 'react-bootstrap';

import dr_img from './../../resources/doutor.jpg'
import avatarDefault from './../../resources/avatar-default.png'
import '../../sass/form.scss'


export const CardsWithoutClinicalBody = (props) => {
    let selected = props.selected
    let selectedIndex = props.selectedIndex

    return (
        <React.Fragment>
            {/* {props.count == 0 && props.setCurrentDay(selected.vagas[0].dataDisponivel)} */}
            <Row style={{padding: 10, boxShadow: '0 0 10px -1px rgba(0,0,0,.2)', marginBottom: 20}}>
                <Col md={12}>
                    <div style={{display: 'flex', marginBottom: 10}}>

                        <Image style={{maxHeight: 80, marginRight: 5}} src="https://cdn3.iconfinder.com/data/icons/business-round-flat-vol-1-1/36/user_account_profile_avatar_person_student_female-512.png" responsive rounded />
                        <div style={{display: 'inline-block'}}>
                            <h3 style={{marginBottom: 0, fontSize: 18}}>{selected.nomeProfissional}</h3>
                            <p>Cardiologista</p>
                        </div>
                    </div>
                    <h4>Selecione uma data para ver os horarios disponiveis</h4>
                    <div className="container-date-professionals">
                        {
                            selected.vagas.map((item, index) => {
                                let date = item.dataDisponivel.split('/')

                                return(
                                    <Button
                                        onClick={()=> props.handleDateChange(item, index)}
                                        key={item.dataDisponivel}
                                        className={`btn btn-primary-rounded ${index == selectedIndex ? 'active' : ''}`}
                                    >
                                        {`${date[0]}/${date[1]}`}
                                    </Button>

                                    // <Button key={item.dataDisponivel} className={`btn btn-primary-rounded`}>{`${date[0]}/${date[1]}`}</Button>

                                )
                            })
                        }
                    </div>
                    <div>
                        {
                            selected.vagas[selectedIndex].horarios.map((item, index) => {
                                return(
                                    <Button
                                        className="btn btn-primary-rounded"
                                        key={item}
                                        style={{marginBottom: 10, marginRight: 10}}
                                        onClick={() => props.handleTimeChange(item, index)}
                                    >
                                        {item}
                                    </Button>
                                )
                            })
                        }
                    </div>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export const ProfessionalMapCard = props => (
    <Panel className="card-user-maps">
        <Panel.Body>
            <div style={{display: 'inline-block'}}>
                <img src={dr_img} style={{width: 140, height: 140, borderRadius: 100}} />
            </div>
            <div style={{display: 'inline-block', marginLeft: 15, position: 'relative', top: 50}}>
                <h3 style={{margin: 0}}><b>{props.nomeProfissional}</b></h3>
                {/* <p style={{color: '#2883cf', margin: 0, fontSize: 16, fontWeight: 500}}>{props.cpfProfissional}</p><br /><br /> */}
            </div>
            <div>
                <h3>TERÇA, 19 DE JUNHO</h3>
                <button>Selecionar</button>
            </div>
        </Panel.Body>
    </Panel>
)

const ProfessionalCard = ({ professional, onSelect, onCancel }) => (
    <Row 
        className={(onCancel) ? "selected search-result" : "search-result"} 
        onClick={() => (onSelect) ? onSelect(professional) : () => {}}>
        { onCancel &&
            <Glyphicon glyph='remove' onClick={onCancel}/>
        }
        <Col sm={3}>
            { professional.avatar ?
                <Image src={professional.avatar} circle style={{width: 40, height: 40}} />
              : <Image src={avatarDefault} circle style={{width: 40, height: 40}} />
            }
            
        </Col>
        <Col sm={9}>
            <p>{professional.nomeSolicitante}</p>
            { professional.idSolicitante
            ? <p>CRM - {professional.idSolicitante}</p>
            : <p><i>Nome digitado</i></p>
            }
        </Col>
    </Row>
)

export class Professional extends React.Component {

    constructor(props) {
        super(props)
        this.state = {
            input: ""
        }
    }

    renderSearch  = () => {

        const onFocus = (event) => {
            this.setState({ inputFocused: true })
        }

        const onBlur = (event) => {
            const node = document.getElementById('search-results-wrapper')
            console.log(node)
            let nextFocused = event.relatedTarget
            if (nextFocused && node.contains(nextFocused)) {
                nextFocused.addEventListener('blur', function _blur(event) {
                    nextFocused.removeEventListener('blur', _blur)
                    onBlur(event)
                })
            } else {
                this.setState({ inputFocused: false })
            }
        }

        return (
            <div className='wrapper-search'>
                <div className='form-group' style={{marginBottom: 0}}>
                    <input
                        value={this.state.input}
                        onChange={this.handleChange}
                        onFocus={onFocus}
                        onBlur={onBlur}
                        style={{height: 50}}
                        className='form-control form-control-lg'
                        placeholder={'Digite aqui o nome do médico'}
                        onKeyUp={this.onKeyUp}
                    />
                </div>

                { (this.state.input.length > 0 || this.state.inputFocused ) && this.props.professionals && 
                    <div id="search-results-wrapper" className="search-results-wrapper" tabIndex="0">
                        { this.state.input.length > 0 && 
                            <div className="search-result" 
                                style={{
                                    border: "1px solid #868689",
                                }}
                                onClick={this.selectDefault}
                            >
                                Não encontrei meu médico! Use o nome digitado.
                            </div>
                        }

                        <div className="search-results-container">
                            {this.renderList()}
                        </div>
                    </div>
                }
            </div>
        )

    }

    renderList = () => {
        if (this.props.professionals) {
            return this.props.professionals.map((professional,key) => <ProfessionalCard key={key} professional={professional} onSelect={this.select}/>)
        }

        return null
    }

    onNext = () => this.props.next(this.props.index)
    onEntered = () => this.setState({ open: true })
    onExited = () => this.setState({ open: false })
    onKeyUp = (event) => {
        event.preventDefault()
        if (event.keyCode === 13) this.selectDefault()
    }

    handleChange = (event) => {
        this.setState({input: event.target.value})
        this.props.manager.publish('onLoadSolicitante', this.state.input)

    }
        select = (selected) => {
        this.setState({ selected }, () => {
            this.props.manager.publish('onSelectProfessional', selected)
        })
    }

    selectDefault = () => {
        this.select({ nome: this.state.input })
    }
    unselect = () => {
        this.setState({ selected: undefined }, () => {
            this.props.manager.publish('onCloseProfessional', null)
        })

    }

    render() {
        let summary = "Quem pediu esses exames?"
        if (!this.state.open && this.state.selected) {
            summary = this.state.selected.nome
        }

        let dateSummary = null
        if (this.props.date && this.props.time) dateSummary = `${this.props.date} - ${this.props.time}`

        return (
            <React.Fragment>
                <Panel.Heading style={{ backgroundColor: '#EEE' }}>
                    <Panel.Title toggle>
                        <Media>
                            <Media.Left align="middle">
                                { this.props.index }
                                {/* {<Image src="https://i.pinimg.com/originals/11/f5/85/11f585f77ac56f861b2b6c17af16fb11.png" height="32px" />} */}
                            </Media.Left>
                            <Media.Body>
                                <Media.Heading>
                                    { this.props.title }
                                </Media.Heading>
                                <small>{summary}</small>

                                { dateSummary &&
                                    <div>
                                        <small>{dateSummary}</small>
                                    </div>
                                }
                            </Media.Body>
                        </Media>
                    </Panel.Title>
                </Panel.Heading>
                <Panel.Collapse onExited={this.onExited} onEntered={this.onEntered}>
                    <Panel.Body>
                        { this.state.selected
                            ? <React.Fragment>
                                <div className="selected-result">
                                    <ProfessionalCard professional={this.state.selected} onCancel={this.unselect} />
                                </div>
                                <Button
                                    className="next-button"
                                    onClick={this.onNext}
                                    style={{
                                        marginTop: "10px"
                                    }}
                                >Avançar</Button>
                              </React.Fragment>
                            : this.renderSearch()
                        }

                    </Panel.Body>
                </Panel.Collapse>
            </React.Fragment>
        )
    }
}

Professional.propTypes = {
    professionals: PropTypes.array.isRequired
}

export default Professional
