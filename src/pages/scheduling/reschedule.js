import React, { Component } from 'react'
import { Grid, Row, Col, Image, Collapse, Button, Glyphicon, Modal } from 'react-bootstrap'
import { connect } from 'react-redux';
import AddToCalendar from 'react-add-to-calendar';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


import Header from './../dashboard/header'
import Page404 from './../404';
import { fetchSchedule, cancelSchedule, getProfessional, postReservation } from '../../actions/a_schedule'
import { RESET_SCHEDULE } from './../../actions/types'

import './../../sass/consult.scss'
import { CardsWithoutClinicalBody } from '../../components/forms/professional';
import moment from 'moment'
import 'moment/locale/pt-br';


moment.locale('pt-BR');


class Consult extends Component {




    state = {
        collapseOpen1: false,
        collapseOpen2: false,
        collapseOpen3: false,
        showModal: false,
        disabledButtonCancel: false,
        selectedIndex: 0,
        allowReschedule: false
    }

    formdata = {}

    componentDidMount() {
        this.props.dispatch(fetchSchedule());
    }

    componentDidUpdate() {
        let initial = 0;

        if(this.props.cancelled && initial == 0) {
            initial = 1;

                        this.props.history.push({
                            pathname: '/new-dashboard',
                            // state: { detail: 'response.data' }
                        })
                    }

        }


    componentWillUnmount() {
        this.props.dispatch({type: RESET_SCHEDULE})
    }

    _weekDay = (day) => {
        // Regex pra retirar espaços no inicio e final da string
        // BUG FIX: Possivel solução de implementação do método trim http://www.pinceladasdaweb.com.br/blog/2009/06/29/javascript-retirando-espacos-de-string-funcao-trim/
        day = day.replace(/^\s+|\s+$/g,"");

        switch(day) {
            case 'sunday':
                return 'Domingo';
            case 'monday':
                return 'Segunda-feira';
            case 'tuesday':
                return 'Terça-feira';
            case 'wednesday':
                return 'Quarta-feira';
            case 'thursday':
                return 'Quinta-feira';
            case 'friday':
                return 'Sexta-feira';
            case 'saturday':
                return 'Sábado';
            default:
                return false;
        }
    }

    _cancelSchedule = (id) => {
        this.props.dispatch(cancelSchedule(id))
        // this.props.dispatch({type: 'schedule/CANCEL_SCHEDULE'})
        this.setState({disabledButtonCancel: false})
    }

    _formatDate = (date) => {
        var dia  = date.split("/")[0];
        var mes  = date.split("/")[1];
        var ano  = date.split("/")[2];

        return ano + '-' + ("0"+mes).slice(-2) + '-' + ("0"+dia).slice(-2);
        // Utilizo o .slice(-2) para garantir o formato com 2 digitos.
    }

    // INÍCIO DAS FUNÇÕES DO MODAL DE REAGENDAMENTO
    //
    handleReschedule = () => {
        const params = {
            'tipoOperacao': 2, // Reagendamento
            'tipoEvento': this.schedule.codTipoEvento,
            'especialidade': this.schedule.codEspecialidade,
            'diaSemana': [1,2,3,4,5,6,7],
            'dataInicial': moment().format("DD/MM/Y"),
            'dataFinal': moment(this.schedule.dataAgendada, "DD/MM/Y").add(7, 'days').format("DD/MM/Y"),
            'periodoDia': 0,
            'idEstabelecimento': this.schedule.codEstabelecimento,
            'codEndereco': this.schedule.codEndereco,
        }
        if ("corpoClinico" in this.schedule) {
            params.codProfissional = this.schedule.corpoClinico.codProfissional
        }

        this.props.dispatch(getProfessional(params))
            .then((profissional) => {
                let selected
                if (profissional.possuiCorpoClinico == "0") {
                    selected = profissional
                } else {
                    selected = profissional.corpoClinico[0]
                }

                this.formdata.selectedDate = selected.vagas[0].dataDisponivel
                this.setState({ selected, showRescheduleModal: true })
            })
            .catch(err => console.log("MOCKED PROFESSIONAL:", err))
    }

    hideRescheduleModal = () => {
        this.setState({ showRescheduleModal: false })
    }

    handleDateChange = (date, index) => {
        this.formdata.selectedDate = date.dataDisponivel
        this.formdata.selectedTime = null
        this.setState({ selectedIndex: index, allowReschedule: false })
    }

    handleTimeChange = (time, index) => {
        this.formdata.selectedTime = time
        this.setState({ allowReschedule: true })
    }

    confirmReschedule = () => {

        const params = {
            'tipoOperacao': 2, // Reagendamento
            'tipoEvento': this.schedule.codTipoEvento,
            'codEspecialidade': this.schedule.codEspecialidade,
            'codEstabelecimento': this.schedule.codEstabelecimento,
            'codEndereco': this.schedule.codEndereco,
            'dataAgendamento': this.formdata.selectedDate,
            'horaAgendamento': this.formdata.selectedTime,
            'idBeneficiario': this.schedule.idBeneficiario,
            'idAgendamentoCancelado': this.schedule.idAgendamento,
        }
        let exclude = true
        if ("corpoClinico" in this.schedule) {
            params.codProfissional = this.schedule.corpoClinico.codProfissional
            exclude = false
        }

        this.setState({ showRescheduleModal: false}, () => {
            this.props.dispatch(postReservation(params, exclude))
                .then(reservationId => {
                    if (reservationId) {
                        this.props.dispatch(fetchSchedule())
                            .then(() => {

                                toast.success("Reagendado com sucesso!")
                            })
                    } else {
                        toast.error("Não foi possível reagendar sua consulta :(")
                    }
                })
        })
    }
    //
    // FIM DAS FUNÇÕES DO MODAL DE REAGENDAMENTO

    handleHideModal = () => {
        this.setState({ showModal: false });
    }

    render() {
        const { params } = this.props.match;

        if(!this.props.schedule)
            return <div>LOADER...</div>

        //if(!params.id) return null;
        const schedule = this.props.schedule.filter((item, index) => {
            return  item.idAgendamento == params.id;
        })[0];

        if(!schedule){ return <Page404 />;}
        else {
            this.schedule = schedule
        }

        const event = {
            title: `${schedule.tipoEvento} ${schedule.especialidade}`,
            description: 'Descrição...',
            location: `${schedule.endereco}`,
            startTime: `${this._formatDate(schedule.dataAgendada)}T${schedule.horaAgendada}:00-03:00`,
            endTime: `${this._formatDate(schedule.dataAgendada)}T${schedule.horaAgendada}:00-03:00`
        }

        return(
            <React.Fragment>


                <div id="consult" style={{height:100, opacity:1}}>
                    {this.handleReschedule}
                        <div className="wrapper-collapse">

                                <Grid>
                                    <Row>
                                        <Col sm={11} smPush={1}>
                                            <Col sm={10} smPush={2}>
                                                <span>Ao reamarcar você cancela o horário e dia atualmente agendados. Tem certeza?</span>
                                                <Button style={{marginLeft: 10}} onClick={this.handleReschedule}>REAGENDAR</Button>
                                            </Col>
                                        </Col>
                                    </Row>
                                </Grid>

                        </div>
                    </div>

                    <Modal
                        show={this.state.showRescheduleModal}
                        onHide={this.hideRescheduleModal}
                        container={this}
                        style={{height:700}}
                    >
                        <CardsWithoutClinicalBody
                            selected={this.state.selected}
                            selectedIndex={this.state.selectedIndex}
                            handleDateChange={this.handleDateChange}
                            handleTimeChange={this.handleTimeChange}
                        />
                        <div className="group-button-checkin">
                            <Button
                                className="btn btn-primary-light btn btn-default"
                                onClick={this.confirmReschedule}
                                disabled={!this.state.allowReschedule}
                            >
                                REAGENDAR
                            </Button>
                            { this.state.allowReschedule &&
                            <p>
                                Seu agendamento será no dia {moment(this.formdata.selectedDate, 'DD/MM/Y').format('D [de] MMMM [de] Y')}
                                <br />
                                daqui a {moment(`${this.formdata.selectedDate} ${this.formdata.selectedTime}`, 'DD/MM/Y HH:mm').toNow(true)} às {this.formdata.selectedTime}
                            </p>
                            }
                        </div>
                    </Modal>
                <ToastContainer />

            </React.Fragment>
        )
    }
}

const mapStateToProps = state => ({
    schedule: state.schedule.object,
    cancelled: state.schedule.cancelled,
    auth: state.auth,
})

export default connect(mapStateToProps)(Consult)