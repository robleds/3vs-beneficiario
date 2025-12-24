import React, { Component } from 'react'
import { render } from 'react-dom'
import cx from 'classnames'
import NonPassiveTouchTarget from './../../lib/NonPassiveTouchTarget'
import TouchCarousel from './TouchCarousel'
import { clamp } from './../../lib/utils'
import touchWithMouseHOC from './touchWithMouseHOC'
import './MedicineCards.css'

// const query = window.location.search.slice(1)
// const enableLoop = /\bloop\b/.test(query)
// const enableAutoplay = /\bautoplay\b/.test(query)

const enableAutoplay = false
const enableLoop = true
const cardSize = 300
const cardPadCount = enableLoop ? 3 : 0
const carouselWidth = window.innerWidth; //clamp(window.innerWidth, 0, 960)

export default class MedicineCards extends Component {

    static defaultProps = {

    }

    constructor(props) {
        super(props);
        this.CarouselContainer = this.CarouselContainer.bind(this);
        this.renderCard = this.renderCard.bind(this);
    }

    CarouselContainer(props) {
        const { cursor, carouselState: { active, dragging }, ...rest } = props
        let current = -Math.round(cursor) % this.props.data.length
        while (current < 0) {
            current += this.props.data.length
        }
        // Put current card at center
        const translateX = (cursor - cardPadCount) * cardSize + (carouselWidth - cardSize) / 2
        return (
            <NonPassiveTouchTarget
                className={cx(
                    'carousel-container',
                    {
                        'is-active': active,
                        'is-dragging': dragging
                    }
                )}>
                <NonPassiveTouchTarget
                    className='carousel-track'
                    style={{ transform: `translate3d(${translateX}px, 0, 0)` }}
                    {...rest} />
                <div className='carousel-pagination-wrapper'>
                    <ol className='carousel-pagination'>
                        {this.props.data.map((_, index) => (
                            <li
                                key={index}
                                className={current === index ? 'current' : ''} />
                        ))}
                    </ol>
                </div>
            </NonPassiveTouchTarget>
        )
    }

    renderCard(index, modIndex) {
        const item = this.props.data[modIndex]
        return (
            <div
                key={index}
                className='carousel-card'
                onClick={() => this.props.onItemSelected(modIndex)}>
                <div
                    className='carousel-card-inner'
                    style={{ backgroundColor: '#FFF' }}>
                    <div className='carousel-title'>{item.Nome}</div>
                    <div className='carousel-text'>
                        <p>{item.Endereco.Logradouro}</p>
                        <p>{item.HorarioFuncionamento}</p>
                    </div>
                </div>
            </div>
        )
    }

    componentDidUpdate() {
        this.touchCarousel.go(this.props.itenSelected * -1)
    }

    render() {
        const Container = touchWithMouseHOC(this.CarouselContainer)
        return (
            <TouchCarousel
                component={Container}
                ref={instance => {this.touchCarousel = instance}}
                cardSize={cardSize}
                cardCount={this.props.data.length}
                cardPadCount={cardPadCount}
                loop={enableLoop}
                autoplay={enableAutoplay ? 2e3 : false}
                renderCard={this.renderCard}
                onRest={index => {
                    this.props.onItemSelected(index);
                }}
            // onDragStart={() => console.log('dragStart')}
            // onDragEnd={() => console.log('dragEnd')}
            // onDragCancel={() => console.log('dragCancel')}
            />
        )
    }
}