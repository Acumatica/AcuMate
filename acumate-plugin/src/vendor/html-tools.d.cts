import type * as HtmlParser from "htmlparser2" with { "resolution-mode": "import" };
import type * as CssSelect from "css-select" with { "resolution-mode": "import" };

export const DomHandler: typeof HtmlParser.DomHandler;
export const Parser: typeof HtmlParser.Parser;
export const selectAll: typeof CssSelect.selectAll;
