import React from 'react'

import { Button } from 'react-bootstrap'
import { connect } from 'react-redux';

import { confirmPaymentSchedule } from './../../actions/a_schedule'

export const MethodPayment = props => {

    const getLinkBoleto = () => {
        let params = {
            idAgendamento: props.reservationId,
            idBeneficiario: props.idBeneficiario,
            tipoPagamento: 2, // Quando é pagamento via boleto tipo = 2 senão tipo = 1 para cartão
            valorCobrado: 70
        }

        props.dispatch(confirmPaymentSchedule(params))
        .then(response => {
            let msgSuccess = 'O agendamento foi confirmado com sucesso!'

            if('codErro' in response && response.codErro == 0 && 'msgErro' in response && response.msgErro == msgSuccess) {
                window.open(response.linkBoleto);
                props.nextStep();
                props.nextStep();
            } else {
                console.warn('Erro para gerar link de pagamento do agendamento!')
                props.nextStep();
                props.nextStep();
            }

            props.changePropsModal({actionBoleto: true});
        });
        // {codErro: 0, msgErro: "O agendamento foi confirmado com sucesso!", linkBoleto: "https://www.boletos.from.nowhere/vkTqLyeVrhSnYLkF"}
        // codErro: 9942, msgErro: "O valor deve ser informado"
    }

    return(
        <div style={{padding: 20}}>
            
            {('title' in props) && (props.title !== '') && <h2 style={{textAlign:'center', padding:0, marginTop:0, marginBottom:0}}>{props.title}</h2>}
            {('subtitle' in props) && (props.subtitle !== '') && <h3 style={{textAlign:'center', padding:0, marginTop:0, marginBottom:20}}>{props.subtitle}</h3>}

            <h4 style={{textAlign: 'center', padding: 10}}>Como deseja pagar?</h4>

            <div style={{textAlign: 'center', display: 'flex', justifyContent: 'center'}}>
                <div style={{margin: 10}}>
                    <Button
                        onClick={props.nextStep}
                        bsStyle="primary" className="btn-primary-light"
                        style={{width: 155, height: 125}}>
                        
                        CARTÃO DE CRÉDITO
                    </Button>
                    {/* <div style={{color: '#A1A1A1', marginTop: 5}}>Sem custo de adesão oferta de lançamento</div> */}
                </div>
                {/* <div style={{margin: 10}}>
                    <Button onClick={getLinkBoleto} bsStyle="primary" className="btn-primary-light" style={{width: 155, height: 125}}>BOLETO</Button>
                    <div style={{color: '#A1A1A1', marginTop: 5}}>R$ 45,00 por 3 meses</div>
                </div> */}
            </div>
        </div>
    )
}

const mapStateToProps = state => ({})

export default connect(mapStateToProps)(MethodPayment)