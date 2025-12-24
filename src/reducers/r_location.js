import { SIGNIN, LOAD_PAGE, SIGNOUT } from '../actions/types';
import { toSlug } from '../lib/slugs';

class Node {
    constructor(slug = 'root', name = 'root', service = null,  parent = null) {
        this.slug = slug
        this.name = name
        this.service = service
        this.parent = parent

        // Private setters
        this.children = {}
        if (this.parent && "children" in this.parent) this.parent.children[this.slug] = this
    }
}

function LinkedList() {
    return {
        head: new Node(),
        nodes: {},
        tail: null,
        params: {},
    }
}
 
export default (state = LinkedList(), action) => {
    const { nodes } = state
    switch (action.type) {
    case SIGNIN:
        action.modules.map((elem) => {
            const slug = toSlug(elem.modulo)
            nodes[slug] = new Node(slug, elem.modulo, elem.link, state.head)

            if ("submodules" in elem) {
                elem.submodules.map((sub) => {
                    const subslug = toSlug(sub.modulo)
                    nodes[subslug] = new Node(subslug, sub.modulo, sub.link, nodes[slug])
                })
            }
        })
        return { ...state, nodes }
    case LOAD_PAGE:
        return { ...state, tail: nodes[toSlug(action.page)], params: action.params }
    case SIGNOUT:
        return LinkedList()
    default:
        return state
    }
}
