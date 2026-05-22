import React, { useRef, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Button as ReactstrapButton } from 'reactstrap';
import classnames from 'classnames';
import DTableIcon from '../DTableIcon';
import DTableToolTip from '../DTableToolTip';
import { generatorBase64Code } from 'dtable-utils';

import './index.css';

const DtableIconButton = ({
  noDisplayBac = false,
  color,
  size = 'large',
  outline = false,
  disabled = false,
  className = '',
  symbol,
  tooltip,
  tooltipPlacement,
  shortcut,
  ...otherProps
}) => {
  const buttonIdRef = useRef(`dtable-icon-button-${generatorBase64Code(8)}`);
  const buttonRef = useRef(null);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const sizeMap = {
    large: '16px',
    middle: '14px',
    small: '12px',
    largest: '32px',
  };

  const normalizedSize = sizeMap[size] || size;

  const iconElement = symbol && (
    <DTableIcon
      symbol={symbol}
      className="dtable-icon-btn__icon"
      ariaHidden={true}
      color={color}
    />
  );

  return (
    <>
      <ReactstrapButton
        ref={buttonRef}
        className={classnames(
          'dtable-icon-btn',
          `dtable-icon-btn--${normalizedSize}`,
          { 'dtable-icon-btn--outlined': outline, 'dtable-icon-btn--solid': !outline },
          { 'dtable-icon-btn--no-background': noDisplayBac },
          className
        )}
        outline={outline}
        disabled={disabled}
        id={buttonIdRef.current}
        {...otherProps}
      >
        {iconElement}
      </ReactstrapButton>

      {tooltip && mounted && (
        <DTableToolTip
          target={buttonIdRef.current}
          placement={tooltipPlacement || 'bottom'}
          shortcut={shortcut}
        >
          {tooltip}
        </DTableToolTip>
      )}
    </>
  );
};

DtableIconButton.propTypes = {
  symbol: PropTypes.string.isRequired,
  size: PropTypes.oneOf(['large', 'middle', 'small', 'largest', '16px', '14px', '12px', '32px']),
  outline: PropTypes.bool,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  tooltip: PropTypes.string,
  tooltipPlacement: PropTypes.string,
  noDisplayBac: PropTypes.bool,
  color: PropTypes.string,
  shortcut: PropTypes.string,
};

export default DtableIconButton;
