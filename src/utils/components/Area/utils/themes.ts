import { t_color_gray_30 as globalBlack300 } from '@patternfly/react-tokens/dist/js/t_color_gray_30';

const pfDependentAxisTickLabels = {
  fill: 'var(--pf-t--global--text--color--subtle)',
  fontFamily: 'var(--pf-v6-chart-global--FontFamily)',
  letterSpacing: 'var(--pf-v6-chart-global--letter-spacing)',
  padding: 5,
};

const axisTicks = {
  size: 5,
  stroke: globalBlack300.value,
  strokeWidth: 1,
};

export const areaTheme = {
  area: {
    style: {
      data: {
        fillOpacity: 0.15,
      },
    },
  },
  chart: {
    padding: {
      bottom: 30,
      left: 60,
      right: 10,
      top: 0,
    },
  },
  dependentAxis: {
    style: {
      axis: {
        stroke: 'EDEDED',
        strokeWidth: 2,
      },
      grid: { stroke: '#EDEDED' },
      tickLabels: pfDependentAxisTickLabels,
      ticks: axisTicks,
    },
  },
};
