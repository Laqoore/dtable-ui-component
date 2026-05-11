import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import DTableToolTip from '../DTableToolTip';

const IconButton = ({ disabled, className, icon, children, title, ...otherProperties }) => {
  const uniqueId = useMemo(() => `seatable-icon-btn-${Math.random().toString(36).substr(2, 9)}`, []);

  return (
    <div
      className={classnames('seatable-icon-btn', className, { 'disabled': disabled })}
      {...otherProperties}
      id={uniqueId}
    >
      <DTableToolTip placement="bottom" target={uniqueId} >
        {title}
      </DTableToolTip>
      {icon && (<i className={classnames('seatable-icon dtable-font', `dtable-icon-${icon}`)} aria-hidden="true"></i>)}
      {children}
    </div>
  );
};

IconButton.propTypes = {
  disabled: PropTypes.bool,
  classnames: PropTypes.string,
  icon: PropTypes.string,
  children: PropTypes.any,
};

export default IconButton;
