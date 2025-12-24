import React, { PureComponent } from "react";

import { withStyles } from "@material-ui/core/styles";
import Divider from "@material-ui/core/Divider";
import Hidden from "@material-ui/core/Hidden";

import { Wrapper } from "../../components/wrappers/Wrapper";
import Layout from "../../components/Layout";
import MySchedules from "./MySchedules";
import ActionCards from "../../components/ActionCards";
import { MyBenefits } from "./DashboardActionCards/MyBenefits";
import { MyServices } from "./DashboardActionCards/MyServices";
import { MyAdditionals } from "./DashboardActionCards/MyAdditionals";
import { DashboardStyles } from "./newDashboard.styles";

class Dashboard extends PureComponent {
  render() {
    const { classes } = this.props;

    return (
      <Layout>
        <Wrapper className={classes.root}>
          <div className={classes.column}>
            <ActionCards {...MyBenefits} />
            <ActionCards {...MyServices} />
            {/* <ActionCards {...MyAdditionals} /> */}
            <Hidden mdUp>
              <MySchedules />
            </Hidden>
          </div>
          <Hidden smDown>
            <Divider className={classes.divider} />
            <div className={classes.column}>
              <MySchedules />
            </div>
          </Hidden>
        </Wrapper>
      </Layout>
    );
  }
}

export default withStyles(DashboardStyles)(Dashboard);
