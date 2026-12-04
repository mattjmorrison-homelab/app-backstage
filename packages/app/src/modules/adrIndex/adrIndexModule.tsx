import {
  createFrontendPlugin,
  PageBlueprint,
} from '@backstage/frontend-plugin-api';
import {
  Content,
  Header,
  Link,
  Page,
  Progress,
  ResponseErrorPanel,
  Table,
  TableColumn,
} from '@backstage/core-components';
import { useApi } from '@backstage/core-plugin-api';
import { EntityRefLink } from '@backstage/plugin-catalog-react';
import { searchApiRef } from '@backstage/plugin-search-react';
import { AdrDocument } from '@backstage-community/plugin-adr-common';
import DescriptionIcon from '@material-ui/icons/Description';
import useAsync from 'react-use/lib/useAsync';

const columns: TableColumn<AdrDocument>[] = [
  {
    title: 'Title',
    field: 'title',
    render: document => <Link to={document.location}>{document.title}</Link>,
  },
  {
    title: 'Entity',
    field: 'entityTitle',
    render: document => <EntityRefLink entityRef={document.entityRef} />,
  },
  { title: 'Status', field: 'status' },
  { title: 'Date', field: 'date' },
];

const AdrIndexContent = () => {
  const searchApi = useApi(searchApiRef);

  const { value, loading, error } = useAsync(async () => {
    const resultSet = await searchApi.query({ term: '', types: ['adr'] });
    return resultSet.results.map(result => result.document as AdrDocument);
  }, [searchApi]);

  if (loading) {
    return <Progress />;
  }

  if (error) {
    return <ResponseErrorPanel error={error} />;
  }

  return (
    <Table
      title="ADRs"
      options={{ paging: false }}
      columns={columns}
      data={value ?? []}
    />
  );
};

const adrIndexPage = PageBlueprint.make({
  params: {
    path: '/all-adrs',
    title: 'All ADRs',
    icon: <DescriptionIcon />,
    loader: async () => (
      <Page themeId="home">
        <Header
          title="All ADRs"
          subtitle="Architecture Decision Records across the catalog"
        />
        <Content>
          <AdrIndexContent />
        </Content>
      </Page>
    ),
  },
});

export const adrIndexPlugin = createFrontendPlugin({
  pluginId: 'adr-index',
  extensions: [adrIndexPage],
});
