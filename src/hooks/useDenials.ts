import { gql, useQuery } from "@apollo/client";
import { useCallback } from "react";

const PAGE_SIZE = 20;

const DENIALS_QUERY = gql`
  query Denials($offset: Int, $limit: Int, $department: String) {
    denials(offset: $offset, limit: $limit, department: $department) {
      items {
        id
        department
        amount
        reason
        date
      }
      total
      hasMore
    }
  }
`;

const ALL_DENIALS_QUERY = gql`
  query AllDenials {
    denials(offset: 0, limit: 10000) {
      items {
        id
        department
        amount
      }
    }
  }
`;

const DEPARTMENTS_QUERY = gql`
  query {
    departments
  }
`;

export function useDenials(department: string) {
  const { data: deptData } = useQuery(DEPARTMENTS_QUERY);
  // needed for denial chart
  const { data: allData } = useQuery(ALL_DENIALS_QUERY);
  const { loading, error, data, previousData, fetchMore } = useQuery(
    DENIALS_QUERY,
    {
      variables: { offset: 0, limit: PAGE_SIZE, department },
    },
  );

  const displayData = data ?? previousData;

  const loadMore = useCallback(() => {
    if (!displayData) return;
    fetchMore({ variables: { offset: displayData.denials.items.length } });
  }, [fetchMore, displayData]);

  return {
    loading,
    error,
    departments: deptData?.departments ?? [],
    allItems: allData?.denials.items ?? [],
    items: displayData?.denials.items ?? [],
    total: displayData?.denials.total ?? 0,
    hasMore: displayData?.denials.hasMore ?? false,
    ready: !!displayData,
    loadMore,
  };
}
