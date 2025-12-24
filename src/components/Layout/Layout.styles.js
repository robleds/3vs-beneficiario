import styled from "styled-components";

import { spacing } from "../../theme/defaultTheme/spacing";

export const Content = styled.div`
  margin-left: ${({ withMargin }) => (withMargin ? spacing.sideMenuBar : 0)}px;
`;
