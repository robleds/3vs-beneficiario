import React from 'react'
import { Media, Image, PanelGroup, Panel, Button, Row, Col } from 'react-bootstrap'
import moment from 'moment';
import Calendar from 'rc-calendar';
import RangeCalendar from 'rc-calendar/lib/RangeCalendar';
import TimePickerPanel from 'rc-time-picker/lib/Panel';
import DayPicker, { DateUtils } from 'react-day-picker';

import 'rc-calendar/assets/index.css';
import 'rc-time-picker/assets/index.css';
import 'react-day-picker/lib/style.css';
import ptBR from 'rc-calendar/lib/locale/pt_BR';

import MomentLocaleUtils from 'react-day-picker/moment';
import 'moment/locale/pt-br';

import '../../sass/form.scss'

// Customizaçao do ptBR:
ptBR.timeSelect = "Selecionar horário"
ptBR.ok = "Próximo"
moment.locale("pt-BR")
// const timePickerElement = <TimePickerPanel
//                             defaultValue={[moment('00:00', 'HH:mm'),moment('00:00', 'HH:mm')]}
//                             showSecond={false}
//                             minuteStep={5}
//                           />;

export class DateTime extends React.Component {
    constructor (props) {
        super(props)

        this.state = {
            date: null,
            period: "0",
            from: moment(props.defaultStart, 'DD/MM/Y').toDate(),
            to: moment(props.defaultEnd, 'DD/MM/Y').toDate(),
            enteredTo: moment(props.defaultEnd, 'DD/MM/Y').toDate(),
            disabledDays: {
                before: new Date(),
            },
        }
    }

    // handleChange = (date) => {
    //     this.setState({date: date})
    //     try {
    //         this.props.setField("startDate", date[0].format("DD/MM/Y"))
    //         this.props.setField("endDate", date[1].format("DD/MM/Y"))
    //     } catch(err) {
    //         // ignore error
    //     }
    // }

    changePeriod = (event) => {
        let period = event.target.value
        this.setState({
            period: period
        }, () => {
            this.props.setField("period", period)
        })
    }

    onNext = () => {
        this.props.next(this.props.index)
    }

    isSelectingFirstDay = (from, to, day) => {
        const isBeforeFirstDay = from && DateUtils.isDayBefore(day, from);
        const isRangeSelected = from && to;
        return !from || isBeforeFirstDay || isRangeSelected;
    }

    handleDayClick = (day) => {
        const { from, to } = this.state;
        if (from && to && day >= from && day <= to) {
            this.handleResetClick();
            return;
        }
        if (this.isSelectingFirstDay(from, to, day)) {
            this.setState({
                from: day,
                to: null,
                enteredTo: null,
            });
        } else {
            this.setState({
                to: day,
                enteredTo: day,
            });
            try {
                this.props.setField("startDate", moment(new Date(from)).format("DD/MM/Y"))
                this.props.setField("endDate", moment(new Date(day)).format("DD/MM/Y"))
            } catch(err) {
                // ignore error
            }
        }
    }

    handleDayMouseEnter = (day) => {
        const { from, to } = this.state;
        if (!this.isSelectingFirstDay(from, to, day)) {
            this.setState({
                enteredTo: day,
            });
        }
    }

    handleResetClick = () => {
        this.setState({
            from: null,
            to: null,
            enteredTo: null
        });
    }

    render() {
        let start, end
        const
            { from, enteredTo } = this.state,
            modifiers = { start: from, end: enteredTo },
            selectedDays = [from, { from, to: enteredTo }];

        if (this.state.from) start = `De: ${moment(new Date(from)).format('LL')}`
        else if (this.props.defaultStart) start = `De: ${moment(this.props.defaultStart, 'DD/MM/Y').format('LL')}`
        else start = "Definir o melhor dia"

        if (this.state.to) end = `Até: ${moment(new Date(enteredTo)).format('LL')}`
        else if (this.props.defaultEnd) end = `Até: ${moment(this.props.defaultEnd, 'DD/MM/Y').format('LL')}`
        else end = null

        return (
            <div>
                {/* <Panel.Heading style={{backgroundColor:"#EEE"}}>
                    <Panel.Title toggle>
                        <Media>
                            <Media.Left align="middle">
                                <Image src="https://image.flaticon.com/icons/svg/34/34389.svg" height="32px"/>
                            </Media.Left>

                            <Media.Body>
                                <Media.Heading>CALENDÁRIO</Media.Heading>
                                <div>
                                    <div>
                                        <small>{start}</small>
                                    </div>
                                    <div>
                                        <small>{end}</small>
                                    </div>
                                </div>
                            </Media.Body>
                        </Media>
                    </Panel.Title>
                </Panel.Heading> */}
                {/* <Panel.Collapse onEntered={() => this.props.scrollToTop('agendamento-accordion-heading-3')}> */}
                <Panel.Collapse>
                    {/* <RangeCalendar
                        style={{marginRight: "auto", marginLeft: "auto"}}
                        locale={ptBR}
                        // timePicker={timePickerElement}
                        onChange={this.handleChange}
                        onOk={this.onNext}
                    /> */}
                    <Panel.Body>
                        <DayPicker
                            className="Range"
                            numberOfMonths={1}
                            fromMonth={from}
                            selectedDays={selectedDays}
                            disabledDays={this.state.disabledDays}
                            modifiers={modifiers}
                            onDayClick={this.handleDayClick}
                            onDayMouseEnter={this.handleDayMouseEnter}
                            locale='pt-br'
                            localeUtils={MomentLocaleUtils}
                            firstDayOfWeek={1}
                            />
                        <Row className="form-group form-inline period-checks">
                            <Col sm={3}>
                                <input
                                    id="agendamento-hora-todo"
                                    type="radio"
                                    name="periodo"
                                    className="agendamento-radio"
                                    onChange={this.changePeriod}
                                    value="0"
                                    defaultChecked
                                />
                                <label htmlFor="agendamento-hora-todo">todos</label>
                            </Col>
                            <Col sm={3}>
                                <input
                                    id="agendamento-hora-manha"
                                    type="radio"
                                    name="periodo"
                                    className="agendamento-radio"
                                    onChange={this.changePeriod}
                                    value="1"
                                />
                                <label htmlFor="agendamento-hora-manha">manhã</label>
                            </Col>
                            <Col sm={3}>
                                <input
                                    id="agendamento-hora-tarde"
                                    type="radio"
                                    name="periodo"
                                    className="agendamento-radio"
                                    onChange={this.changePeriod}
                                    value="2"
                                />
                                <label htmlFor="agendamento-hora-tarde">tarde</label>
                            </Col>
                            <Col sm={3}>
                                <input
                                    id="agendamento-hora-night"
                                    type="radio"
                                    name="periodo"
                                    className="agendamento-radio"
                                    onChange={this.changePeriod}
                                    value="3"
                                />
                                <label htmlFor="agendamento-hora-night">noite</label>
                            </Col>
                        </Row>
                    </Panel.Body>
                </Panel.Collapse>
            </div>
        )
    }
}