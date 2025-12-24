import React from 'react';
import { connect } from 'react-redux';

import './../../sass/menu.scss';
import store from '../../store'
import ConnectedLink from '../../lib/link';

export class Menu extends React.Component {
    componentDidMount() {
        this.insertIconMenuList();
        this.toggleSubMenuList();
    }

    toggleSubMenuList = () => {
        let items_menu = document.querySelectorAll('#header .menu-nav .has-child > a');
        for(let i = 0; i < items_menu.length; i++) {
            items_menu[i].onclick = function() {
                this.parentNode.classList.toggle('loaded')
            }
        }
    }


    insertIconMenuList = () => {
        let items_menu  = document.querySelectorAll('#header .menu-nav .has-child'),
            icon        = '<span class="icon glyphicon glyphicon-menu-right"></span>';

        for(let i = 0; i < items_menu.length; i++) {
            items_menu[i].insertAdjacentHTML('afterbegin', icon)
        }
    }

    render() {
        const nodes = this.props.nodes
        const tail = this.props.tail

        return(
            <div className="menu-nav">
                <ul className="list">
                {Object.keys(nodes).map((slug) => {
                    let node = nodes[slug]
                    let classes = { }
                    let item;

                    if ((tail) && ((node === tail) || ("parent" in tail && node === tail.parent))) classes.className = "loaded"

                    if (Object.keys(node.children).length > 0) {
                        const children = node.children
                        item = (
                            <li key={node.slug} className={`has-child ${classes.className || ""}`.trim()} >
                                <ConnectedLink to={`/${node.slug}`}>{node.name}</ConnectedLink>
                                <ul className="sub-list">
                                    {Object.keys(children).map((subslug) => {
                                        let subnode = children[subslug]
                                        let subclasses = {}
                                        if (tail && (subnode === tail)) subclasses.className = "loaded"

                                        return (
                                            <li key={subnode.slug} { ...subclasses }>
                                                <ConnectedLink to={`/${subnode.slug}`}>{subnode.name}</ConnectedLink>
                                            </li>
                                        )
                                    })}
                                </ul>
                            </li>
                        )
                    } else {
                        item = (
                            <li key={node.slug} { ...classes }>
                                <ConnectedLink to={`/${node.slug}`}>{node.name}</ConnectedLink>
                            </li>
                        )
                    }

                    return item
                })}
                    {/* <li className="has-child">
                        <a>item 1</a>
                        <ul className="sub-list">
                            <li><a>sub item 1</a></li>
                            <li><a>sub item 2</a></li>
                        </ul>
                    </li>
                    <li>
                        <a>item 2</a>
                    </li>
                    <li>
                        <a>item 3</a>
                    </li>
                    <li className="has-child">
                        <a>item 4</a>
                        <ul className="sub-list">
                            <li><a>sub item 1</a></li>
                            <li><a>sub item 2</a></li>
                        </ul>
                    </li> */}
                </ul>
            </div>
        )
    }
}

const mapStateToProps = state => ({
    nodes: state.locations.head.children,
    tail: state.locations.tail
})

export default connect(mapStateToProps)(Menu)