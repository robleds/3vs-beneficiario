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
        this.props.dispatch(fetchSchedule())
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
                        // this.props.history.push(`/consult/${reservationId}`)
                        this.props.history.push('/new-dashboard/')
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
                <Header />

                <div id="consult">
                    <div className="section-1">
                        <Grid>
                            <Row>
                                <Col sm={12}>
                                    <h2>PORTAL DO PACIENTE</h2>
                                    <h1>Agendamentos</h1>
                                </Col>
                            </Row>
                        </Grid>
                    </div>

                    <div className="section-2">
                        <Grid>
                            <Row>
                                <Col sm={1}>
                                    <Glyphicon glyph="scissors" />
                                </Col>
                                <Col sm={6}>
                                    <div>
                                        <h2>{schedule.tipoEvento} {schedule.especialidade}</h2>
                                        <p className="date-consult">{schedule.tipoDia}, {schedule.dataAgendada} às {schedule.horaAgendada}h</p>
                                    </div>
                                    <div className="box-2">
                                        <p>Consulta com: <b>{'corpoClinico' in schedule ? schedule.corpoClinico.nomeProfissional : schedule.nomeEstabelecimento}</b></p>
                                        <p>Paciente: <b>{schedule.nomeBeneficiario}</b></p>
                                    </div>
                                </Col>
                                <Col sm={5} className="col-3">
                                    <p>Unidade: <b>{schedule.nomeEstabelecimento}</b></p>
                                    <p>{schedule.endereco} - {schedule.bairro} - {schedule.cidade}</p>

                                    <div className="box-2">
                                        <Button>COMO CHEGAR</Button>
                                        <Button className="btn-icon-options"><Glyphicon glyph="option-vertical" /></Button>
                                    </div>
                                </Col>
                            </Row>
                        </Grid>
                    </div>

                    <div className="section-3">
                        <Grid onClick={() => this.setState({ collapseOpen1: !this.state.collapseOpen1 })}>
                            <Row>
                                <Col sm={1}>
                                    <Glyphicon className="icon-header" glyph="credit-card" />
                                </Col>
                                <Col sm={11}>
                                    <p className="colapsed-header-content-title">Pagamento Online</p>
                                    <p>Informações sobre seu pagamento online</p>
                                    <Glyphicon glyph={`chevron-${this.state.collapseOpen1 ? 'up' : 'down'}`} className="icon-arrow" />
                                </Col>
                            </Row>
                        </Grid>
                        <div className="wrapper-collapse">
                            <Collapse in={this.state.collapseOpen1}>
                                <Grid>
                                    <Row>
                                        <Col sm={11} smPush={1}>
                                            <Col sm={2}>
                                                <p className="colapsed-list-item-title-label">Valor da consulta</p>
                                            </Col>
                                            <Col sm={10}>
                                                <b className="price-total">R$ {schedule.valorEvento}</b>
                                            </Col>
                                        </Col>
                                    </Row>

                                    <Row>
                                        <Col sm={11} smPush={1} style={{alignItems: 'center', display: 'flex'}}>
                                            <Col sm={2}>
                                            <p className="colapsed-list-item-title-label">Status do Pagamento</p>
                                            </Col>
                                            <Col sm={10}>
                                                <div className="row-2">
                                                    <Glyphicon className="icon-header" glyph="credit-card" />
                                                    <p>{schedule.statusPagamento}</p>
                                                </div>

                                            </Col>
                                        </Col>
                                    </Row>

                                    <Row>
                                        <Col sm={11} smPush={1}>
                                            <Col sm={10} smPush={2}>
                                                <p style={{color: '#1164a6'}}>Sua consulta continua confirmada!</p>
                                                <p>Você pode pagar diretamente no dia da sua visita ou tentar novamente.</p>
                                                <Button style={{marginRight: 10}}>QUERO PAGAR ONLINE</Button>
                                                <a href={schedule.linkBoleto} target="_blank"><Button>IMPRIMIR BOLETO</Button></a>
                                            </Col>
                                        </Col>
                                    </Row>
                                </Grid>
                            </Collapse>
                        </div>

                        <Grid onClick={() => this.setState({ collapseOpen2: !this.state.collapseOpen2 })}>
                            <Row>
                                <Col sm={1}>
                                    <Glyphicon className="icon-header" glyph="check" />
                                </Col>
                                <Col sm={11}>
                                    <p className="colapsed-header-content-title">Preparo</p>
                                    <p>Tudo que você precisa saber antes da sua consulta</p>
                                    <Glyphicon glyph={`chevron-${this.state.collapseOpen2 ? 'up' : 'down'}`} className="icon-arrow" />
                                </Col>
                            </Row>
                        </Grid>
                        <div className="wrapper-collapse">
                            <Collapse in={this.state.collapseOpen2}>
                                <Grid>
                                    <Row>
                                        <Col sm={11} smPush={1}>
                                            <Col sm={2}>
                                                <p className="colapsed-list-item-title-label">Preparo da consulta</p>
                                            </Col>
                                            <Col sm={10}>
                                                <p>
                                                    Um lembrete: <b>o horário agendado é para seu atendimento na recepção, não na consulta.</b>
                                                </p>
                                                <br />

                                                <ul>
                                                    <li>Não esqueça de levar seus exames;</li>
                                                    <li>Não precisa chegar antes do horário marcado</li>
                                                    <li>Se for um acompanhante, lembre-o da data, hora e local da consulta;</li>
                                                </ul>
                                                <br />

                                                <p>
                                                    Trazer exames anteriores, receitas médicas e medicamentos (nome e dosagem) em uso.
                                                </p>
                                                <br />

                                                <p>
                                                    Pacientes que necessitam de avaliação para atividade física devem passar em consulta médica.
                                                    O atestado para atividade física somente será liberado após avaliação médica e possíveis resultados de exames.
                                                </p>
                                            </Col>
                                        </Col>
                                    </Row>
                                </Grid>
                            </Collapse>
                        </div>

                        <Grid onClick={() => this.setState({ collapseOpen3: !this.state.collapseOpen3 })}>
                            <Row>
                                <Col sm={1}>
                                    <Glyphicon className="icon-header" glyph="info-sign" />
                                </Col>
                                <Col sm={11}>
                                    <p className="colapsed-header-content-title">Informações</p>
                                    <p>Tudo que você precisa saber sobre sua consulta</p>
                                    <Glyphicon glyph={`chevron-${this.state.collapseOpen3 ? 'up' : 'down'}`} className="icon-arrow" />
                                </Col>
                            </Row>
                        </Grid>
                        <div className="wrapper-collapse">
                            <Collapse in={this.state.collapseOpen3}>
                                <Grid>
                                    <Row>
                                        <Col sm={11} smPush={1}>
                                            <Col sm={2}>
                                                <p className="colapsed-list-item-title-label">Dados da consulta</p>
                                            </Col>
                                            {/* <Col sm={1}>
                                                <Image src="https://react-bootstrap.github.io/thumbnail.png" circle responsive />
                                            </Col> */}
                                            <Col sm={10}>
                                                <p style={{color: '#33a3dc'}}>
                                                    {schedule.tipoDia}, {schedule.dataAgendada} às {schedule.horaAgendada}h
                                                </p>
                                                <p>
                                                    Profissional: <b>{'corpoClinico' in schedule ? schedule.corpoClinico.nomeProfissional : schedule.nomeEstabelecimento}</b>
                                                </p>
                                                <br />

                                                <p>
                                                    Paciente: <b>{schedule.nomeBeneficiario}</b>
                                                </p>
                                                <p>
                                                    Agendado por: <b>{this.props.auth.user.nome}</b>
                                                </p>
                                                <br />

                                                <p>
                                                    Unidade: <b>{schedule.nomeEstabelecimento}</b>
                                                </p>
                                                <p>
                                                    {schedule.endereco} - {schedule.bairro} - {schedule.cidade}
                                                </p>
                                            </Col>
                                        </Col>
                                    </Row>

                                    <Row>
                                        <Col sm={11} smPush={1}>
                                            <Col sm={10} smPush={2}>
                                                <Button onClick={this.handleReschedule}>REAGENDAR</Button>
                                                <Button style={{marginLeft: 10}} onClick={() => this.setState({ showModal: true })}>CANCELAR</Button>
                                                <button onClick={()=>{
                        // props.seeRoute(String(props.detail.latitude+','+props.detail.longitude));
                        window.open('https://www.google.com/maps/dir/Current+Location/'+props.detail.latitude+','+props.detail.longitude,'_blank');
                    }} type="button" className='btn btn-success'>Como Chegar</button>
                

                                                <div className="generate-ical">
                                                    <AddToCalendar event={event} buttonLabel="EXPORTAR EVENTO" />
                                                </div>
                                            </Col>
                                        </Col>
                                    </Row>
                                </Grid>
                            </Collapse>
                        </div>
                    </div>

                    <Modal
                        show={this.state.showModal}
                        onHide={this.handleHideModal}
                        container={this}
                        className="wrapper-modal-cancel"
                        aria-labelledby="contained-modal-title"
                        >
                        <Modal.Header closeButton>
                            <Modal.Title id="contained-modal-title">
                                Cancelamento de Serviço
                            </Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            Você tem certeza que quer cancelar esse serviço?
                        </Modal.Body>
                        <Modal.Footer>
                            <Button disabled={this.state.disabledButtonCancel ? true : false} onClick={() => this._cancelSchedule(schedule.idAgendamento)}>CANCELAR AGENDAMENTO</Button>
                            <Button onClick={this.handleHideModal}>REAGENDAR</Button>
                        </Modal.Footer>
                    </Modal>

                    <Modal
                        show={this.state.showRescheduleModal}
                        onHide={this.hideRescheduleModal}
                        container={this}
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
                </div>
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