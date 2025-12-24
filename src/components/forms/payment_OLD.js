import React from 'react';
import { Col, Image, Media, Nav, NavItem, Panel, Row, Tab, Button } from 'react-bootstrap';


const CreditCardForm = (props) => (
    <div>
        <Row className='form-group'>
            <Col sm={12}>
                <label htmlFor='input-agendamento-cc-name'>Nome no cartão</label>
                <input
                    id='input-agendamento-cc-name'
                    type="text"
                    className='form-control'
                    onChange={props.onChange}
                    value={props.cc_name}
                />
            </Col>
        </Row>
        <Row className='form-group'>
            <Col sm={12}>
                <label htmlFor='input-agendamento-cc-number'>Cartão de crédito</label>
                <input
                    id='input-agendamento-cc-number'
                    type="number"
                    className='form-control'
                    onChange={props.onChange}
                    value={props.cc_number}
                    placeholder={`Número do seu cartão ${props.cc_label}`}
                />
            </Col>
        </Row>
        <Row className='form-group'>
            <Col sm={4}>
                <label htmlFor='input-agendamento-cc-month'>Mês</label>
                <input
                    id='input-agendamento-cc-month'
                    type="number"
                    className='form-control'
                    onChange={props.onChange}
                    value={props.cc_month}
                    placeholder="MM"
                />
            </Col>
            <Col sm={4}>
                <label htmlFor='input-agendamento-cc-year'>Ano</label>
                <input
                    id='input-agendamento-cc-year'
                    className='form-control'
                    onChange={props.onChange}
                    value={props.cc_year}
                    placeholder="AAAA"
                />
            </Col>
            <Col sm={4}>
                <label htmlFor='input-agendamento-cc-cv'>Código</label>
                <input
                    id='input-agendamento-cc-cv'
                    className='form-control'
                    onChange={props.onChange}
                    value={props.cc_cvc}
                    placeholder="CVC"
                />
            </Col>
        </Row>
    </div>
)

const BoletoForm = (props) => (
    <div>
        <Row>
            <Col sm={12}>
                <label htmlFor='input-agendamento-cc-cv'>Código</label>
                <input
                    id='input-agendamento-cc-cv'
                    className='form-control'
                    onChange={props.onChange}
                    value={props.cc_cvc}
                    placeholder="CVC"
                />
            </Col>
        </Row>
    </div>
)

export class Payment extends React.Component {

    constructor(props) {
        super(props)

        this.state = {
            activeKey: "1"
        }
    }
    selectOption = (activeKey) => {
        this.setState({ activeKey })
    }

    render() {
        return (
            <div>
                <Panel.Heading style={{backgroundColor:"#EEE"}}>
                    <Panel.Title toggle>
                        <Media>
                            <Media.Left align="middle">
                                <Image src="https://png.icons8.com/ios/1600/bank-card-back-side.png" height="32px"/>
                            </Media.Left>
                            <Media.Body>
                                <Media.Heading>
                                    PAGAMENTO
                                </Media.Heading>
                                <small>Definir método de pagamento</small>
                            </Media.Body>
                        </Media>
                    </Panel.Title>
                </Panel.Heading>
                <Panel.Body>
                    <Row>
                        <Col sm={12}>
                            <h4>Resumo do Agendamento</h4>
                        </Col>
                    </Row>
                    <Row>
                        <Col sm={12}>
                            <Row><Col sm={12}><b>Nome do Paciente</b></Col></Row>
                            <Row><Col sm={12}>{this.props.patient || "José Silva"}</Col></Row>
                        </Col>
                    </Row>
                    <Row>
                        <Col sm={4}>
                            <Row><Col sm={12}><b>Horário</b></Col></Row>
                            <Row><Col sm={12}>{this.props.schedule || "13-06-2018 às 11:00"}</Col></Row>
                        </Col>
                        <Col sm={8}>
                            <Row><Col sm={12}><b>Local</b></Col></Row>
                            <Row><Col sm={12}>{this.props.locale || "Av. das Américas 4000, Sala 309"}</Col></Row>
                        </Col>
                    </Row>
                    <br />
                    <Row>
                        <Col sm={12}>
                            <Row><Col sm={12} className="bg-success text-success"><b>Preço Total</b></Col></Row>
                            <Row><Col sm={12} className="text-success"><h3>{this.props.price || "R$ 250,00"}</h3></Col></Row>
                        </Col>
                    </Row>
                    <hr />
                    <Row>
                        <Col sm={12}>
                            <h4>Opções de Pagamento</h4>
                        </Col>
                    </Row>
                    <Tab.Container activeKey={this.state.activeKey} onSelect={this.selectOption} id="agendamento-pagamento">
                        <Row className="clearfix">
                            <Col sm={12} style={{marginBottom: "10px"}}>
                                <Nav navbar bsStyle="pills">
                                    <NavItem eventKey="1">
                                        <Image src="https://cdn2.iconfinder.com/data/icons/shopping-online-e-commerce-store/512/visa-512.png" height="48px" align="middle"/>
                                    </NavItem>
                                    <NavItem eventKey="2">
                                        <Image src="https://cdn2.iconfinder.com/data/icons/shopping-online-e-commerce-store/512/mastercard-512.png" height="48px" align="middle"/>
                                    </NavItem>
                                    <NavItem eventKey="3">
                                        <Image src="https://www.shareicon.net/data/512x512/2015/11/11/670325_logo_512x512.png" height="48px" align="middle"/>
                                    </NavItem>

                                    <NavItem eventKey="4" className="text-muted">
                                        <Image src="http://www.gv.ufjf.br/gru/img/nti-gru.png" height="48px" align="middle"/>
                                        &nbsp;&nbsp;BOLETO
                                    </NavItem>
                                </Nav>
                            </Col>
                            <Col sm={12}>
                                <Tab.Content animation>
                                    <Tab.Pane eventKey="1">
                                        <CreditCardForm
                                            cc_label="VISA"
                                        />
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="2">
                                        <CreditCardForm
                                            cc_label="MasterCard"
                                        />
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="3">
                                        <CreditCardForm
                                            cc_label="AMEX"
                                        />
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="4">
                                        <CreditCardForm
                                            cc_label="Boleto"
                                        />
                                    </Tab.Pane>
                                </Tab.Content>
                            </Col>
                        </Row>
                    </Tab.Container>
                    <Button className="btn btn-primary" type="submit" onClick={this.props.onPay}>Pagar</Button>
                </Panel.Body>

            </div>
        )
    }
}
