import React from 'react';
import  './../../sass/modal.scss';

const switchColor = (status) => {
        switch (status[0]) {
            case 'Confirmado': return'#008b00'    
            case 'Agendado': return '#b7a12e'
            case 'Reagendamento': return'#b7a12e'
            case 'Realizado': return'8d8d8d'
            default: return'#8d8d8d'
            }
        }

const modal = props => (
    <div className='Modal'
        style={{ 
            transform: props.showModal ? 'translateY(0)' : 'translateY(-300vh)',
            borderColor: switchColor(props.item.statusAgendamento.split(' ', 1)) 
        }}>
        {props.children}
    </div>
);

export default modal