import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export type Article = {
  id: string;
  title: string;
  body: string;
  createdAt: Date;
};

type ArticleCardProps = {
  article: Article,
}

const demo: Article = {
  id: "1",
  title: "Input Validation with Zod",
  body:
    "Untrusted input should always be validated at the boundary of the application.\n" +
    "\n" +
    "Zod lets you define schemas in TypeScript and infer static types from them. Parse request bodies, query parameters, and headers before passing data deeper into the system.\n" +
    "\n" +
    "Return clear validation errors to clients. Validation protects against malformed data, injection attempts, and subtle bugs caused by unexpected types. Keep schemas close to the routes that use them.",
  createdAt: new Date(),
};

export default function ArticleCard({article}: ArticleCardProps) {
  return (
    <Card size="sm" className="rounded-sm w-2xl">
      <CardHeader>
        <CardTitle className="font-bold">{article.title}</CardTitle>
      </CardHeader>
      <CardContent className="text-muted-foreground">{article.body}</CardContent>
    </Card>
  );
}
