import React from 'react';
import { ModalHeader } from 'reactstrap';
import DtableIconButton from '../DtableIconButton';
import { getLocale } from '../lang';

import './index.css';

const DTableModalHeader = ({ children, ...props }) => {
  const customCloseBtn = (
    <DtableIconButton
      symbol="dtable-icon-x"
      tooltip={getLocale('Close')}
      aria-label={getLocale('Close')}
      onClick={props.toggle}
    />
  );
  return (
    <ModalHeader {...props} close={customCloseBtn}>
      {children}
    </ModalHeader>
  );
};

export default DTableModalHeader;
