import React, { FC } from 'react';
import { Helmet } from 'react-helmet';

import { PageSection, Title } from '@patternfly/react-core';
import { useNetworkingTranslation } from '@utils/hooks/useNetworkingTranslation';

import './error-page.scss';

type ErrorPageProps = {
  message: string;
  title?: string;
};

const ErrorPage: FC<ErrorPageProps> = ({ message, title }) => {
  const { t } = useNetworkingTranslation();

  return (
    <div>
      <Helmet>
        <title>{title || t('Error')}</title>
      </Helmet>
      <>
        <PageSection hasBodyWrapper={false} >
          <Title headingLevel="h2">{t('Error')}</Title>
        </PageSection>
        <PageSection hasBodyWrapper={false} className="networking-plugin-error-page" >
          {title && (
            <Title className="error-page-title" headingLevel="h2">
              {title}
            </Title>
          )}
          {message && <div className="pf-v5-u-text-align-center">{message}</div>}
        </PageSection>
      </>
    </div>
  );
};

export default ErrorPage;
