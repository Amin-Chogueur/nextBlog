export type TPost = {
  _id: string;
  title: string;
  body: string;

  tags: string[];

  categories: {
    title: string;
  }[];

  user: {
    name: string;
    role: "ADMIN" | "USER";
  };

  createdAt: string | Date;
  updatedAt: string | Date;
};
