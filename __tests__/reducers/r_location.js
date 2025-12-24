import { SIGNIN, LOAD_PAGE } from '../../src/actions/types'
import locations from '../../src/reducers/r_location'
import { toSlug } from '../../src/lib/slugs'

describe('Reducer de Localizações', () => {
    // const initialState = {
    //     nodes: {},
    // }
    const modules = [
        { 
            modulo: 'Agendamento', 
            link: '/agendamento', 
            submodules: [
                { modulo: 'Beneficiário', link: '/agendamento/beneficiario' },
                { modulo: 'Prestador', link: '/agendamento/prestador' },
            ] 
        },
        { modulo: 'Consultas', link: '/consultas' },
        { modulo: 'Exames', link: '/exames' }
    ]


    it('Tem nodes vazios inicialmente', () => {
        const action = {
            type: 'OTHER',
        }

        // Usando undefined para que valor default seja usado.
        const nodes = locations(undefined, action).nodes
        expect(nodes).toEqual({})
    })

    it('Seus nodes são gerados com SIGNIN', () => {
        const action = {
            type: SIGNIN,
            modules,
        }

        // Usando undefined para que valor default seja usado.
        const nodes = locations(undefined, action).nodes
        expect(nodes).not.toEqual({})
    })

    it('Seus nodes são indexados por slug do módulo', () => {
        const action = {
            type: SIGNIN,
            modules,
        }

        // Usando undefined para que valor default seja usado.
        const nodes = locations(undefined, action).nodes

        // Vamos pegar o primeiro, 'Agendamento' como exemplo
        const slug = toSlug(modules[0].modulo)
        expect(nodes[slug]).toBeDefined()
    })

    // Vamos salvar os dados do próximo teste, para usar no seguinte!
    let savedState;
    it('Tem nós com metadados e link ao parente', () => {
        const action = {
            type: SIGNIN,
            modules,
        }

        // Usando undefined para que valor default seja usado.
        savedState = locations(undefined, action)
        const nodes = savedState.nodes

        // Vamos pegar o último, 'Exames' como exemplo
        const slug = toSlug(modules[2].modulo)
        const location = nodes[slug]

        expect(location.name).toBe(modules[2].modulo)
        expect(location.service).toBe(modules[2].link)
        expect(location.parent.name).toBe('root')
        expect(Object.keys(location.parent.children)).toHaveLength(modules.length)
    })

    it('Configura o fim da lista de nós (tail) no LOAD_PAGE', () => {
        const action = {
            type: LOAD_PAGE,
            page: modules[0].link // '/agendamento'
        }

        const tail = locations(savedState, action).tail
        expect(tail).toBeDefined()
        expect(tail.name).toBe(modules[0].modulo)
    })

    it('Carrega o objeto parâmetros no LOAD_PAGE', () => {
        let params = {
            'date': 'yesterday',
        }

        const action = {
            type: LOAD_PAGE,
            page: modules[0].link, // '/agendamento'
            params,
        }

        const parameters = locations(savedState, action).params
        expect(parameters).toEqual(params)
    })

    it('Não duplica filhos com o mesmo slug', () => {
        const action = {
            type: SIGNIN,
            modules,
        }

        // Note que estamos dando SIGNIN em reducer com estado salvo anterior.
        // locations.head.children pode ser duplicado com isso!
        const head = locations(savedState, action).head
        expect(Object.keys(head.children)).toHaveLength(modules.length)
    })
})