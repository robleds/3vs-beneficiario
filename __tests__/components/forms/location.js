import React from 'react'
import { shallow } from 'enzyme'
import renderer from 'react-test-renderer'
import { Location } from 'components/forms/location'

describe('Location', () => {
    it('Renderiza corretamente em forma fechada', () => {
        const tree = renderer.create(<Location />).toJSON()
        expect(tree).toMatchSnapshot()
    })

    it('Renderiza corretamente em forma fechada com endereço', () => {
        const address = 'Avenida Paulista, 380'
        const tree = renderer.create(<Location address={address}/>).toJSON()
        expect(tree).toMatchSnapshot()
    })

    it('Renderiza corretamente em forma aberta', () => {
        const tree = renderer.create(<Location open />).toJSON()
        expect(tree).toMatchSnapshot()
    })

    it('Contém campo de CEP', () => {
        const form = shallow(<Location open />)
        const cep = form.find('[placeholder="Digite seu CEP"]')
        expect(cep).toHaveLength(1)
    })

    it('Contém botão de preenchimento manual', () => {
        const form = shallow(<Location open />)
        const button = form.find('button')
        expect(button).toHaveLength(1)
        expect(button.props().children).toBe('Ou preencha seu endereço manualmente')
    })

    it('onClick do botão de preenchimento manual faz aparecer formulário manual', () => {
        const form = shallow(<Location open />)
        const button = form.find('button')
        button.simulate('click')

        const inputs = form.find('input')
        // Esperamos 3 inputs: endereço, bairro, cidade, estado.
        expect(inputs).toHaveLength(4)
    })

    it('Em forma fechada sem endereço, resumo avisa de preenchimento incompleto', () => {
        const form = shallow(<Location />)
        const summary = form.find('.resumo.incompleto')
        expect(summary).toHaveLength(1)
        expect(summary.props().children).toBe('Preenchimento incompleto')
    })

    it('Em forma fechada com endereço, resumo mostra o endereço', () => {
        const address = 'Avenida Paulista, 380'
        const form = shallow(<Location address={address} />)
        const summary = form.find('.resumo')
        expect(summary).toHaveLength(1)
        expect(summary.props().children).toBe(address)
    })

    it('onChange do CEP troca o valor do CEP', () => {
        const form = shallow(<Location open />)
        const cep = form.find('[placeholder="Digite seu CEP"]')

        const event = { target: { name: 'cep', value: '123456' } }
        cep.simulate('change', event)

        expect(form.state().cep).toBe('123456')
    })

    it('onChange do CEP não chama getLatLng com CEP inválido (menor)', () => {
        const getLatLng = jest.fn().mockImplementation(() => {})

        const form = shallow(<Location open getLatLng={getLatLng} />)
        const cep = form.find('[placeholder="Digite seu CEP"]')

        const event = { target: { name: 'cep', value: '123456' } }
        cep.simulate('change', event)

        expect(getLatLng).not.toHaveBeenCalled()
    })

    it('onChange do CEP não chama getLatLng com CEP inválido (maior)', () => {
        const getLatLng = jest.fn().mockImplementation(() => {})

        const form = shallow(<Location open getLatLng={getLatLng} />)
        const cep = form.find('[placeholder="Digite seu CEP"]')

        const event = { target: { name: 'cep', value: '123456789' } }
        cep.simulate('change', event)

        expect(getLatLng).not.toHaveBeenCalled()
    })

    it('onChange do CEP chama getLatLng com CEP válido', () => {
        const getLatLng = jest.fn().mockImplementation(() => {})

        const form = shallow(<Location open getLatLng={getLatLng} />)
        const cep = form.find('[placeholder="Digite seu CEP"]')

        const event = { target: { name: 'cep', value: '12345678' } }
        cep.simulate('change', event)

        expect(getLatLng).toHaveBeenCalled()
    })

})
