import React, { PureComponent, Fragment } from "react";

import Hidden from "@material-ui/core/Hidden";

import moment from "../../lib/moment";
import { toCurrency } from "../../lib/currency";
import Disclaimer from './../../components/disclaimer';

import ProfilePhoto from "../ProfilePhoto";
import MySignature from "./MySignature";
import MyAccount from "./MyAccount";

import { SideMenuBarWrapper, SideMenuBarDrawer } from "./SideMenuBar.styles";

class SideMenuBar extends PureComponent {
  state = {
    openDisclaimer: false
  }

  renderItems = () => {
    const { user } = this.props;

    return (
      <Fragment>
        <ProfilePhoto />
        <MySignature
          disclaimer={() => this.setState({ openDisclaimer: true })}
          status={user.status === 0 ? 'Ativo' : 'Inativo'}
          paymentStatus={user.statusPagamento === 0 ? 'Adimplente' : 'Inadimplente'}
          planValue={toCurrency(user.vlrPlano)}
          dueDate={moment(user.dataAdesao, "DD/MM/YYYY")
            .add(1, "month")
            .format("DD/MM/YYYY")}
        />
        <MyAccount dependents={user.dependentes} />
      </Fragment>
    );
  };

  render() {
    console.log('disclaimer', this.state.openDisclaimer );
    const { isDrawerOpen, onClose } = this.props;

    return (
      <Fragment>
        <Hidden smDown>
          <SideMenuBarWrapper>{this.renderItems()}</SideMenuBarWrapper>
        </Hidden>
        <Hidden mdUp>
          <SideMenuBarDrawer open={isDrawerOpen} onClose={onClose}>
            {this.renderItems()}
          </SideMenuBarDrawer>
        </Hidden>
        <Disclaimer
          ref={'disclaimer'}
          show={this.state.openDisclaimer}
          onClose={() => this.setState({ openDisclaimer:false })}
          onAccepted={() => this.setState({ openDisclaimer:false })} />
      </Fragment>
    );
  }
}

export default SideMenuBar;
