import React, { forwardRef, ReactNode } from 'react';
import classNames from 'classnames';

type PrometheusGraphProps = {
  children?: ReactNode;
  className?: string;
  title?: string;
};

const PrometheusGraph = forwardRef<HTMLDivElement, PrometheusGraphProps>(
  ({ children, className, title }, ref) => (
    <div className={classNames('graph-wrapper graph-wrapper__horizontal-bar', className)} ref={ref}>
      {title && <h5 className="graph-title">{title}</h5>}
      {children}
    </div>
  ),
);

export default PrometheusGraph;
