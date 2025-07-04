interface TableHeaders {
  label: string;
  value: string;
  order?: {
    asc: "ASC";
    decs: "DESC";
  };
}

const tableHeadings: TableHeaders[] = [
  {
    label: "Issue",
    value: "title",
    order: {
      asc: "ASC",
      decs: "DESC",
    },
  },
  {
    label: "Status",
    value: "status",
    order: {
      asc: "ASC",
      decs: "DESC",
    },
  },
  {
    label: "Created",
    value: "createdAt",
    order: {
      asc: "ASC",
      decs: "DESC",
    },
  },
];

export default tableHeadings;
