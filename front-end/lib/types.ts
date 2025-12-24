export type Citation =
  | {
      id: number;
      type: "pdf";
      source: string; //url
      page: number;
    }
  | {
      id: number;
      type: "web";
      source: string;
    };
