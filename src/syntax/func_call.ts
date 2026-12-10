import { AllFuncCallNodes } from "sql-parser-cst";
import { CstToDocMap } from "../CstToDocMap";
import { group, indent, join, line } from "../print_utils";

export const funcCallMap: Partial<CstToDocMap<AllFuncCallNodes>> = {
  func_call: (print) => {
    const fnCall = print(["name", "args"]);
    const extras = print(["filter", "over"]);
    if (extras.length > 1) {
      return group([fnCall, indent([line, join(line, extras)])]);
    } else {
      return group(join(" ", [fnCall, ...extras]));
    }
  },
  func_args: (print, node) =>
    join(line, [
      ...print(["distinctKw", "args"]),
      ...(node.nullHandlingKw ? print.spaced("nullHandlingKw") : []),
      ...print(["orderBy", "limit", "having"]),
    ]),
  filter_arg: (print) => print.spaced(["filterKw", "where"]),
  over_arg: (print) => print.spaced(["overKw", "window"]),
  having_arg: (print) => print.spaced(["havingKw", "minMaxKw", "expr"]),
  named_arg: (print) =>
    group([
      print("name"),
      " ",
      print("operator"),
      indent([line, print("value")]),
    ]),

  // cast(expr AS type)
  cast_func_args: (print) =>
    print.spaced(["expr", "asKw", "dataType", "format"]),
  cast_format: (print) => print.spaced(["formatKw", "string", "timezone"]),
  cast_format_timezone: (print) => print.spaced(["atTimeZoneKw", "timezone"]),

  // raise(LEVEL, expr)
  raise_func_args: (print, node) =>
    node.expr ? join(", ", print(["typeKw", "expr"])) : print("typeKw"),

  // extract(DAY FROM expr)
  extract_func_args: (print) => print.spaced(["unit", "fromKw", "expr"]),

  // week(MONDAY)
  week_unit: (print) => print(["weekKw", "args"]),
};
