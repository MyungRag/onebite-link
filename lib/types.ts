export type Folder = {
  id: number;
  name: string;
};

export type LinkMetadata = {
  title: string;
  url: string;
  description: string;
  thumbnail?: string;
};

export type Bookmark = LinkMetadata & {
  id: number | string;
  folderId: number | string;
};
