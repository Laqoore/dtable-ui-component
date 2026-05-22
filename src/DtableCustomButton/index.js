import React from 'react';
import PropTypes from 'prop-types';
import { Button as ReactstrapButton } from 'reactstrap';
import classnames from 'classnames';
import DTableIcon from '../DTableIcon';

import './index.css';

const DtableCustomButton = ({ variant = 'default', size = 'large', block = false, inline = false, disabled = false, icon = null, iconPosition = 'left', className = '', children, fillColor = false, isOutline = true, ...otherProps }) => {
  const getReactstrapColor = (variant) => {
    const colorMap = {
      'primary': 'warning',
      'default': 'light',
      'secondary': 'light',
      'secondary-filled': 'light',
    };
    return colorMap[variant] || 'light';
  };

  const btnClassNames = classnames(
    'dtable-custom-button',
    `dtable-custom-button--${variant}`,
    `dtable-custom-button--${size}`,
    `${fillColor && variant === 'secondary-filled' ? 'secondary-filled-dtable' : ''}`,
    {
      'dtable-custom-button--block': block,
      'dtable-custom-button--inline': inline,
      'dtable-custom-button--with-icon': icon,
      'dtable-custom-button--icon-right': icon && iconPosition === 'right',
      'dtable-custom-button--no-outline': !isOutline,
    },
    className
  );

  const iconElement = icon && (
    <DTableIcon
      symbol={icon}
      className="dtable-custom-button__icon"
      ariaHidden={true}
    />
  );


  return (
    <ReactstrapButton
      className={btnClassNames}
      color={getReactstrapColor(variant)}
      outline={isOutline}
      disabled={disabled}
      block={block}
      {...otherProps}
    >
      {icon && iconPosition === 'left' && iconElement}
      {children && <span className="dtable-custom-button__text">{children}</span>}
      {icon && iconPosition === 'right' && iconElement}
    </ReactstrapButton>
  );
};

DtableCustomButton.propTypes = {
  variant: PropTypes.oneOf(['primary', 'default', 'secondary', 'secondary-filled']),
  size: PropTypes.oneOf(['max', 'large', 'middle', 'small']),
  block: PropTypes.bool,
  inline: PropTypes.bool,
  disabled: PropTypes.bool,
  icon: PropTypes.string,
  iconPosition: PropTypes.oneOf(['left', 'right']),
  className: PropTypes.string,
  fillColor: PropTypes.bool,
  isOutline: PropTypes.bool,
  children: PropTypes.node,
};

export default DtableCustomButton;
