import { Keyword, Literal } from "sql-parser-cst";
import { CstToDocMap } from "../CstToDocMap";
import { AllPrettierOptions } from "../options";

export const literalMap: CstToDocMap<Literal> = {
  /** cst-ignore: value */
  number_literal: (print) => print("text"),
  /** cst-ignore: value */
  boolean_literal: (print, node, path, options) =>
    printLiteral(node.valueKw, options),
  /** cst-ignore: value */
  string_literal: (print) => print("text"),
  /** cst-ignore: value */
  blob_literal: (print) => print("text"),
  /** cst-ignore: value */
  null_literal: (print, node, path, options) =>
    printLiteral(node.nullKw, options),
  numeric_literal: (print) => print.spaced(["numericKw", "string"]),
  bignumeric_literal: (print) => print.spaced(["bignumericKw", "string"]),
  date_literal: (print) => print.spaced(["dateKw", "string"]),
  time_literal: (print) => print.spaced(["timeKw", "string"]),
  datetime_literal: (print) => print.spaced(["datetimeKw", "string"]),
  timestamp_literal: (print) => print.spaced(["timestampKw", "string"]),
  interval_literal: (print) =>
    print.spaced(["intervalKw", "precision", "value", "unit"]),
  json_literal: (print) => print.spaced(["jsonKw", "string"]),
  jsonb_literal: (print) => print.spaced(["jsonbKw", "string"]),
};

export const printLiteral = <T>(
  node: Keyword,
  options: AllPrettierOptions<T>,
) => {
  switch (options.sqlLiteralCase) {
    case "preserve":
      return node.text;
    case "upper":
      return node.text.toUpperCase();
    case "lower":
      return node.text.toLowerCase();
  }
};
