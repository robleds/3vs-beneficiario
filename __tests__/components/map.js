import React from 'react'
import { mount, ReactWrapper } from 'enzyme'
import { ProppedMap, MapControl } from 'components/map'
import renderer from 'react-test-renderer'

// FIXME:
// Google Maps renderiza assincronamente, o que torna o teste unitário impossível.
// Mock?x
describe('ProppedMap', () => {
    const props = {
        select: () => {},
    }
    it('Renderiza corretamente com localizações', () => {
        const locations = [
            {latitude: -23.008974, longitude: -43.296455, title: 'Dr. Felipe Cunha', type: 'Cardiologista'},
            {latitude: -23.009334, longitude: -43.295255, title: 'Dra. Elzira Nunes', type: 'Endocrinologista'},
            {latitude: -23.010189, longitude: -43.294335, title: 'Dr. Fábio Enúncio', type: 'Alergista'},
        ]

        const tree = renderer.create(<ProppedMap { ...props } locations={locations}/>).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

describe('MapControl', () => {
    afterEach(() => {
        var node = document.body;
        while (node.firstChild) {
            node.removeChild(node.firstChild);
        }
    }) 

    it('Renderiza componentes filhos dentro de nó com id="wrapper-map"', () => {
        // Inserindo o div com id=wrapper-map no DOM
        const body = document.querySelector('body')
        const root = document.createElement('div')
        root.setAttribute('id', 'wrapper-map')
        body.appendChild(root)

        // Esperamos que o div se insira no wrapper-map.
        const mapControl = mount(
            <MapControl>
                <div className="disabled-map-warning">
                    <span>Alerta</span>
                </div>
            </MapControl>
        )

        // Enzyme não funciona legal com createPortal ainda.
        // Testando direto com funções do DOM
        let map = document.querySelector('#wrapper-map')
        let warning = map.querySelector('.disabled-map-warning')
        expect(warning.outerHTML).toBe(mapControl.html())
    })
})