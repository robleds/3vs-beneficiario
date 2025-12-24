import React from 'react';
import moment from 'moment'

import Aside from './aside';
import MyModal from './modal';
import Details from './details';
import Cards  from './cards';

import Consult from './../../pages/scheduling/reschedule.js'
import Apolice from './../../components/apolice'
import Subscription from './../../components/subscription'
import Disclaimer from './../../components/disclaimer'
import MapRoutes from './../../components/maproutes'
import MethodPayment from './../../components/lightbox/methodPayment';
import SuccessPage, { Payment } from '../../components/forms/payment';

import MultiStep from './../../lib/multistep';
import { clearState } from './../../lib/storage';
import { connect } from 'react-redux'; 
import {Modal, Button, Grid, Tab, Tabs} from 'react-bootstrap';

import { fetchSchedule, cancelSchedule, getProfessional, postReservation } from '../../actions/a_schedule'
import {CardsWithoutClinicalBody} from "../../components/professional/cards-without-clinical-body";
import {CardsWithClinicalBody} from "../../components/professional/cards-with-clinical-body";
import {toast, ToastContainer} from "react-toastify";




class Dashboard extends React.Component {

    constructor(props, context) {
        super(props, context);

        this.handleSelect = this.handleSelect.bind(this);
        this.state = {
            key: 'Consulta',
            mock : {
                bairro:"ICARAI",
                cep:"24220-121",
                cidade:"NITEROI",
                codEndereco:"1",
                codEspecialidade:"2",
                codEstabelecimento:"7884",
                codStatusAgendamento:"1",
                codStatusPagamento:"1",
                codTipoEvento:"1",
                codTipoPagamento:"",
                dataAgendada:"11/07/2018",
                dtMovimentacao:"27/06/2018 09:24:43",
                endereco:"RUA MARIZ E BARROS, 176 SL 603",
                especialidade:"Cardiologia",
                horaAgendada:"15:40",
                idAgendamento:"1952",
                idBeneficiario:"3",
                latitude:"-22.9079560",
                longitude:"-43.1063912",
                nomeBeneficiario:"LUIS INACIO CARDOSO",
                nomeEstabelecimento:"CARDIOLOGIA MARIZ E BARROS SC",
                statusAgendamento:"Agendado (Aguardando Pagamento)",
                statusPagamento:"Aguardando A Escolha Do Tipo De Pagamento",
                tipoDia:"quarta-feira",
                tipoEvento:"Consulta",
                tipoPagamento:"",
                uf:"RJ",
                valorEvento:"70.00"
            },
            showModal: false,
            openDisclaimer: false,
            openApolice: false,
            openMapRoutes: false,
            showModalRemarcar: false,
            openSubscription: false,
            openPayment: false,
            paymentOptions: {},
            propsModal: {}
        }

        this.formdata = {
            // Sempre verdadeiro no agendamento
            operation: 1,
            event: 1,
            specialty: '',
            establishmentId: 1,
            addressId: 1,
            reservationDate: 1,
            reservationTime: 1,
            patientId: 1,
            // Valores default
            period: 0,
            days: [1,2,3,4,5,6,7],
            city: "Rio de Janeiro",
            state: "RJ",
            latitude: -23.009274,
            longitude: -43.295355,
            sideMenu: false
        }
    }



    componentDidMount() {
        // check subscription status
        console.log('****** didmount dashboard', this.props.isUserMadeByRegister);
        if (this.props.isUserMadeByRegister) {
            this.setState({ openSubscription:true });
            if (this.props.messages.subscription === false) {
            }
        }
        this.props.dispatch(fetchSchedule())
    }

    handlePaymentOpen = (params) => {
        this.setState({show: true, paymentOptions: params})
        // console.log('handleOpen >>', this.state.show, params)
    }

    handlePayment = () => {
        // TODO: Call 3VS payment service.
    }

    changePropsModal = (props) => {
        this.setState({propsModal: props})
    }
    
    handleSelect = (key) => {
        this.setState({ key });
    }
    
    handleModal = (item) => {
        this.setState({ showModal: true, mock: item });
    }
    
    closeModal = () => {
        this.setState({ showModal: false});
        this.closeModalRemarcar();
    }

    handleModalRemarcar = (item) => {
        this.setState({ showModalRemarcar: true, mock: item });
    }

    closeModalRemarcar = () => {
        this.setState({ showModalRemarcar: false});
    }
    
    logout = () => {
        // console.log('logout');
        clearState();
        window.location.reload();
    }

    _cancelSchedule = (id) => {
        this.props.dispatch(cancelSchedule(id))
            .then(() => {
                this.props.history.push(`/new-dashboard`)
                toast.success("Cancelado com sucesso!")
            },()=> { toast.error("Não foi possível cancelar :(") })

        this.props.dispatch({type: 'schedule/CANCEL_SCHEDULE'})
        //this.setState({disabledButtonCancel: false})
    }

    isValidForm = () => {
        const requiredParams = {
            'tipoOperacao': this.formdata.operation,
            'tipoEvento': this.formdata.event,
            'codEspecialidade': this.formdata.specialty,
            'codEstabelecimento': this.formdata.establishmentId,
            // 'codProfissional': this.formdata.professionalId,
            'codEndereco': this.formdata.addressId,
            'dataAgendamento': this.formdata.reservationDate,
            'horaAgendamento': this.formdata.reservationTime,
            'idBeneficiario': this.formdata.patient ? this.formdata.patient.id : null,
        }

        let valid = true
        Object.keys(requiredParams).map((key) => {
            if (requiredParams[key] === undefined || requiredParams[key] === null) {
                valid = false
            }
        })

        return valid
    }

    onSubmit = () => {
        const params = {
            'tipoOperacao': this.formdata.operation,
            'tipoEvento': this.formdata.event,
            'codEspecialidade': this.formdata.specialty,
            'codEstabelecimento': this.formdata.selectedEstablishmentId,
            'codProfissional': this.formdata.professionalId,
            'codEndereco': this.formdata.selectedAddressId,
            'dataAgendamento': this.formdata.reservationDate,
            'horaAgendamento': this.formdata.reservationTime,
            'idBeneficiario': this.formdata.patient ? this.formdata.patient.id : null,
        }

        this.setState({ buttonScheduleValue:'AGENDANDO...' });

        this.props.postReservation(params, this.formdata.exclude)
            .then((reservationId) => {
                // console.log('Reservation Done', reservationId);
                if (reservationId) {
                    this.props.openModal({
                        reservationId,
                        idBeneficiario: this.formdata.patient ? this.formdata.patient.id : null,
                        closeModal: this.props.closeModal
                    })
                    // sessionStorage.removeItem('scheduleData')
                    // sessionStorage.removeItem('state')
                    this.setState({isOpen: false})
                }
                else {
                    console.log('Erro ao obter Reservation Id');
                    this.setState({ buttonScheduleValue:'ERRO, TENTE NOVAMENTE' });
                }
            })
            .catch((error)=>{
                console.log("error reservation", error)
                this.setState({ buttonScheduleValue:'ERRO, TENTE NOVAMENTE' });
            });
    }

    handleMenu = () => {
        let menuOpen = this.state.sideMenu;
        this.setState({ sideMenu: !menuOpen });
    }

    handleClosePaymentModal = () => {
        clearState();
        window.location.reload();
    }

    render() {

        let today = moment(new Date(), 'DD/MM/Y').format('D [de] MMMM [de] YYYY').toUpperCase();
        let totalConsultas = 0;
        let totalExames = 0;
        if (this.props.schedule !== null) {
            this.props.schedule.forEach(element => {
                if (element.codTipoEvento === '1') {
                    totalConsultas++;
                }
                else if (element.codTipoEvento === '2') {
                    totalExames++;
                }
            });
        }



        const steps = [
            {
                title: 'Método',
                component: <MethodPayment
                    nextStep={() =>this._multistep.nextStep()}
                    changePropsModal={this.changePropsModal}
                    title="TERCEIRA VIA EM SAÚDE"
                    subtitle="R$20,00 mensais = titular e três dependentes"
                    {...this.state.paymentOptions} />
            },
            {
                title: 'Dados',
                component: <Payment
                    nextStep={() =>this._multistep.nextStep()}
                    prevStep={() =>this._multistep.prevStep()}
                    onPay={this.handlePayment}
                    changePropsModal={this.changePropsModal}
                    {...this.state.paymentOptions} />
            },
            {
                title: 'Confirmação',
                component: <SuccessPage
                    nextStep={() =>this._multistep.nextStep()}
                    prevStep={() =>this._multistep.prevStep()}
                    closeModal={this.handleClose}
                    {...this.state.propsModal} />
            }
        ]



        return(
            <React.Fragment>
                <main className='app-main moveAppMain'>
                    <Aside
                        date={today}
                        user={this.props.user}
                        messages={this.props.messages}
                        logout={this.logout}
                        seeSubscription={() => this.setState({ openSubscription:true })}
                        seeDisclaimer={() => this.setState({ openDisclaimer:true })}
                        seeApolice={() => this.setState({ openApolice:true })}
                        history={this.props.history}
                        sideMenu={this.state.sideMenu}
                        handleMenu={this.handleMenu}
                        showModal={this.state.showModal}/>
                    <Disclaimer
                        ref={'disclaimer'}
                        show={this.state.openDisclaimer}
                        onClose={() => this.setState({ openDisclaimer:false })}
                        onAccepted={() => this.setState({ openDisclaimer:false, isDisclaimerAgreed:true })} />
                    <Apolice
                        ref={'apolice'}
                        show={this.state.openApolice}
                        onClose={() => this.setState({ openApolice:false })} />
                    <Subscription
                        ref={'subscription'}
                        show={this.state.openSubscription}
                        onAccept={() => this.setState({ openSubscription:false, openPayment:true })}
                        onClose={() => this.handleClosePaymentModal()} />
                    <MapRoutes
                        ref={'maps'}
                        show={this.state.openMapRoutes}
                        path={this.state.path}
                        onClose={() => this.setState({ openMapRoutes:false })} />
                    

                    <div id='dashboard'>
                        
                        <div className='headerAgendamento'>
                            <h3 className={this.state.showModal ? 'hide' : 'show'}>
                            {/* <i className="fas fa-bars" onClick={this.handleMenu}> </i> */}
                            AGENDAMENTOS</h3>
                            <h3 className={this.state.showModal ? 'show' : 'hide'}
                            onClick={this.closeModal} style={{cursor:'pointer'}} ><i className="fas fa-chevron-left"></i> VOLTAR</h3>
                        </div>

                        <MyModal showModal={this.state.showModal} item ={this.state.mock}>
                            <Details handleModalRemarcar={this.handleModalRemarcar} cancel={this._cancelSchedule} detail={this.state.mock} closeModal={this.closeModal} seeRoute={(path_in)=>this.setState({path:path_in, openMapRoutes:true})}/>
                            <ToastContainer />
                        </MyModal>

                        {/* <MyModal showModal={this.state.showModalRemarcar} item ={this.state.mock}>
                            <Consult auth={this.props.auth} schedule={this.state.schedule} match={ {params :{
                                'tipoOperacao': 2,
                                'id':this.state.mock.idAgendamento,
                                'tipoEvento': this.state.mock.tipoEvento,
                                'codEspecialidade': this.state.mock.codEspecialidade,
                                'codEstabelecimento': this.state.mock.codEstabelecimento,
                                // 'codProfissional': this.formdata.professionalId,
                                'codEndereco': this.state.mock.codEndereco,
                                'dataAgendamento': this.state.mock.dataAgendada,
                                'horaAgendamento': this.state.mock.horaAgendada,
                                'idBeneficiario': this.state.mock.idBeneficiario,
                            }}} />
                        </MyModal> */}

                        <Modal
                            className="lightbox"
                            onHide={()=>this.handleClosePaymentModal()}
                            show={this.state.openPayment}>
                                <Modal.Header closeButton={true} />
                                <MultiStep ref={(multistep) => this._multistep = multistep} steps={steps} titleHeader="ATIVE SEU PLANO DE ADESÃO" />
                        </Modal>

                        <Tabs activeKey={this.state.key}
                            onSelect={this.handleSelect}
                            id="controlled-tab-example">
                            
                            <Tab eventKey={'Consulta'} title="CONSULTAS">
                                {totalConsultas > 0 && <Cards data={this.props.schedule} state={this.state.key}
                                    handleModal={this.handleModal} showModal={this.state.showModal}
                                    handleModalRemarcar={this.handleModalRemarcar} showModal={this.state.showModalRemarcar}
                                />}
                                {totalConsultas === 0 && <div style={{marginLeft:20, marginTop:20}}>Você ainda não tem nenhum histórico de consulta.</div>}
                            </Tab>

                            <Tab eventKey={'Exame'} title="EXAMES">
                                {totalExames > 0 && <Cards data={this.props.schedule} state={this.state.key}
                                    handleModal={this.handleModal} showModal={this.state.showModal}/>}
                                {totalExames === 0 && <div style={{marginLeft:20, marginTop:20}}>Você ainda não tem nenhum histórico de exames.</div>}
                            </Tab>

                            <Tab eventKey={'Terapia'} title="TERAPIAS">
                                <Cards data={this.props.schedule} state={this.state.key}
                                    handleModal={this.handleModal} showModal={this.state.showModal}/>
                            </Tab>

                        </Tabs>

                    </div>

                </main> 
            </React.Fragment>
        )
    }
}

const mapStateToProps = state => ({
    schedule: state.schedule.object,
    user: state.auth.user,
    isUserMadeByRegister: state.profile,
    selectedProfessional: state.professionals.selected,
    messages: state.messages,
})

export default connect(mapStateToProps)(Dashboard)