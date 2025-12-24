import React from 'react';
import PropTypes from 'prop-types';
import { Col, Image, Media, Panel, Row, Button } from 'react-bootstrap';

import '../../sass/form.scss'

const PatientCard = props => (
    <Panel>
        <Panel.Body className="patient-card" onClick={props.onClick.bind(null, props)}>
            <Row style={{ display: 'flex', alignItems: 'center' }}>
                <Col sm={3}>
                    <Image src="https://cdn3.iconfinder.com/data/icons/business-round-flat-vol-1-1/36/user_account_profile_avatar_person_student_female-512.png" height="60px" />
                </Col>
                <Col sm={9}>
                    <p>{props.nome}</p>
                    <p>CPF: {props.cpf}</p>
                </Col>
            </Row>
        </Panel.Body>
    </Panel>
)

export class Patient extends React.Component {

    constructor(props) {
        super(props)
        this.state = {}
    }

    selectPatient = (patient) => {
        this.setState({ patient: patient.nome }, () => {
            this.props.setField("patient", patient)
            this.props.next(this.props.index)

            if (this.props.manager) this.props.manager.publish('onSelectPatient', patient)
        })
    }

    onEnter = () => {
        document.querySelector('#agendamento-accordion-heading-3 .vertical-border').style.bottom = 0
    }
    onExited = () => {
        document.querySelector('#agendamento-accordion-heading-3 .vertical-border').style.bottom = '40px'
    }

    onEntered = () => {
        this.props.scrollToTop('agendamento-accordion-heading-3')
    }

    render() {
        let summary
        if ("patient" in this.state) summary = this.state.patient
        else if (this.props.defaultPatient) summary = this.props.defaultPatient.nome
        else summary = "Quem é o paciente?"

        return (
            <div>
                <Panel.Heading style={{ backgroundColor: '#EEE' }}>
                    <Panel.Title toggle>
                        <Media>
                            <Media.Left align="middle">
                                { this.props.index }
                                {/* <Image src="https://i.pinimg.com/originals/11/f5/85/11f585f77ac56f861b2b6c17af16fb11.png" height="32px" /> */}
                            </Media.Left>
                            <Media.Body>
                                <Media.Heading>
                                    PACIENTE
                                </Media.Heading>
                                <small>{summary}</small>
                            </Media.Body>
                        </Media>
                    </Panel.Title>
                </Panel.Heading>
                <Panel.Collapse onExited={this.onExited} onEntered={this.onEntered} onEnter={this.onEnter}>
                    <Panel.Body>
                        <Row>
                            <Col key={index} sm={12} className="patient-row">
                                <PatientCard {...this.props.patients} onClick={this.selectPatient}/>
                            </Col>
                        </Row>
                        { this.props.patients && "dependentes" in this.props.patients &&
                            this.props.patients.dependentes.map((patient, index) => (
                                <Row key={index}>
                                    <Col sm={12} className="patient-row">
                                        <PatientCard {...patient} onClick={this.selectPatient}/>
                                    </Col>
                                </Row>
                            ))
                        }
                    </Panel.Body>
                </Panel.Collapse>
            </div>
        )
    }
}

Patient.propTypes = {
    patients: PropTypes.object.isRequired
}

export default Patient
