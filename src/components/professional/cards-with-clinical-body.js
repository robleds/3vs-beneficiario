import React, { Component } from 'react'
import { Row, Col, Image, Button, Collapse, FormControl, FormGroup } from 'react-bootstrap'

let objGlobal = {}


export class CardsWithClinicalBody extends Component {
    state = {
        index: 0,
        currentObjHours: {},
        defaultOpen: true,
        stateCollapse: {}
    }

    componentDidMount() {
        let objCollapse = {}
        this.props.corpoClinico.map((professional, key) => {
            if (this.props.setField) {
                this.props.setField("professionalId", null)
                this.props.setField("reservationDate", professional.vagas[0].dataDisponivel)
    
                if (!professional.possuiCorpoClinico) {
                    this.props.setField("professionalId", professional.codProfissional)
                    this.props.setField("exclude", false)
    
                } else {
                    this.props.setField("exclude", true)
                }
            }

            objGlobal = {
                ...objGlobal,
                [key]: {
                    codProfissional: professional.codProfissional,
                    currentIndex: 0
                }
            }

            objCollapse = {
                ...objCollapse,
                [key]: key == 0 ? true : false
            }

            this.setState({
                currentObjHours: objGlobal,
                stateCollapse: objCollapse
            })
        })
        
    }

    handleDateChange = (e) => {
        let paramsDate = JSON.parse(e.target[e.target.selectedIndex].getAttribute('paramsDate'))
        if(this.props.setField) {
            this.props.setField("reservationTime", null)
            this.props.setField("reservationDate", paramsDate.dataDisponivel)
            this.props.setField("professionalName", paramsDate.nomeProfissional)
        }

        this.setState({
            currentObjHours: {
                ...this.state.currentObjHours,
                [paramsDate.cardKey]: {
                    currentIndex: paramsDate.currentIndex,
                    codProfissional: paramsDate.codProfissional
                }
            }
        })
    }

    handleTimeChange = (horario, nomeProfissional, vaga) => {
        if(this.props.setField) {
            this.props.setField("selectedAddressId", this.props.data.addressId)
            this.props.setField("selectedEstablishmentId", this.props.data.establishmentId)
            this.props.setField("reservationTime", horario)
            this.props.setField("reservationDate", vaga.dataDisponivel)
            this.props.setField("professionalName", nomeProfissional)
        }

        this.props.closeModalProfessional()
        this.props.next(2)
    }

    handleCollapse = (key) => {
        this.setState({
            stateCollapse: {
                ...this.state.stateCollapse,
                [key]: !this.state.stateCollapse[key]
            }
        })
    }

    render() {
        return(
            this.props.corpoClinico.map((professional, key) => {
                professional['cardKey'] = key
                return(
                    <div key={key} style={{padding: '0 15px', marginBottom: 20, boxShadow: '5px 0 20px -1px rgba(0,0,0,.2)', backgroundColor: '#fff'}}>
                        <Row style={{padding: 10, cursor: 'pointer'}}>
                            <Col md={12} onClick={() => this.handleCollapse(key)}>
                                <div style={{display: 'flex'}}>
                                    <Image style={{maxHeight: 84, marginRight: 15}} src="http://www.haoc.org.br/img/noticias/72/real/129_401.jpg" responsive rounded />
                                    <div style={{display: 'inline-block'}}>
                                        <h3 style={{marginBottom: 0, fontSize: 18, marginTop: 5}}>{professional.nomeProfissional}</h3>
                                        {/* <p>Cardiologista</p> */}
                                        <p>{this.props.endereco}</p>
                                    </div>
                                </div>
                            </Col>
                        </Row>

                        <Collapse in={key in this.state.stateCollapse && this.state.stateCollapse[key]}>
                            <Row style={{marginBottom: 20, borderTop: '1px solid #c6ebfc'}}>
                                <div style={{padding: 10, position: 'relative'}}>
                                    <Col md={4}>
                                        <p style={{fontSize: 11, fontWeight: 700}}>Selecione uma data para ver os horários disponiveis</p>
                                        <div className="container-date-professionals">
                                            <FormGroup controlId="formControlsSelect">
                                                <FormControl componentClass="select" placeholder="select" onChange={this.handleDateChange} style={{fontWeight: 700}}>
                                                    <option selected disabled>Escolha a data</option>
                                                    {
                                                        professional.vagas.map((vaga, index) => {
                                                            let paramsDate = {
                                                                dataDisponivel: vaga.dataDisponivel,
                                                                cardKey: key,
                                                                currentIndex: index,
                                                                codProfissional: professional.codProfissional,
                                                                nomeProfissional: professional.nomeProfissional
                                                            }
                        
                                                            return(
                                                                <option
                                                                    key={index}
                                                                    data-key={index}
                                                                    paramsDate={JSON.stringify(paramsDate)}
                                                                    vagas={professional.vagas}
                                                                    value={vaga.dataDisponivel}
                                                                    selected={key in this.state.currentObjHours && index == this.state.currentObjHours[key].currentIndex ? true : false}
                                                                >
                                                                    {vaga.dataDisponivel}
                                                                </option>
                                                            )
                                                        })
                                                    }
                                                </FormControl>
                                            </FormGroup>
                                        </div>
                                    </Col>
                                    <Col md={8} style={{paddingBottom: 10}}>
                                        <p style={{fontSize: 11, fontWeight: 700}}>Selecione seu horário</p>
                                        <div style={{overflowY: 'scroll', maxHeight: 125}}>
                                            { key in this.state.currentObjHours &&
                                                professional.vagas[this.state.currentObjHours[key].currentIndex].horarios.map(time => {
                                                    return(
                                                        <Button
                                                            className="btn btn-primary-rounded"
                                                            key={time}
                                                            style={{marginBottom: 10, marginRight: 10}}
                                                            onClick={() => {this.handleTimeChange(time, professional.nomeProfissional, professional.vagas[this.state.currentObjHours[key].currentIndex]); this.props.setField("professionalId", this.state.currentObjHours[key].codProfissional);}}
                                                        >
                                                            {time}
                                                        </Button>
                                                    )
                                                })
                                            }
                                        </div>
                                    </Col>
                                </div>
                            </Row>
                        </Collapse>
                    </div>
                )
            })
        )
    }
}