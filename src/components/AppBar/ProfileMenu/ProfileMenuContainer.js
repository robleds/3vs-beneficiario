import { connect } from 'react-redux';
import { compose } from 'recompose';

import ProfileMenu from './ProfileMenu';

const mapStateToProps = ({ auth }) => ({
  name: auth.user.nome,
})

export default compose(
  connect(mapStateToProps, null)
)(ProfileMenu)