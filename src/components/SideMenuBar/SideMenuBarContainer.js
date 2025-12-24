import { connect } from 'react-redux';
import { compose } from 'recompose';

import SideMenuBar from './SideMenuBar';

const mapStateToProps = ({ auth }) => ({
  user: auth.user,
})

export default compose(
  connect(mapStateToProps, null)
)(SideMenuBar)