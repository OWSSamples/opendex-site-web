import NotFoundPage from "@/routes/$";
import {CorporatePage} from "./CorporatePage";
import {getCorporatePageByPath} from "./corporate-page-registry";

type CorporatePageRouteProps = {
  pathname: string;
};

export function CorporatePageRoute({pathname}: CorporatePageRouteProps) {
  const page = getCorporatePageByPath(pathname);

  if (!page) {
    return <NotFoundPage />;
  }

  return <CorporatePage page={page} />;
}
