import { AllFuncCallNodes } from "sql-parser-cst";
import { CstToDocMap } from "../CstToDocMap";
import { group, indent, join, line } from "../print_utils";

export const funcCallMap: CstToDocMap<AllFuncCallNodes> = {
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
  cast_expr: (print) => print(["castKw", "args"]),
  cast_arg: (print) => print.spaced(["expr", "asKw", "dataType", "format"]),
  cast_format: (print) => print.spaced(["formatKw", "string", "timezone"]),
  cast_format_timezone: (print) => print.spaced(["atTimeZoneKw", "timezone"]),
  raise_expr: (print) => print(["raiseKw", "args"]),
  raise_expr_type: (print) => print("typeKw"),
  extract_expr: (print) => print(["extractKw", "args"]),
  extract_from: (print) => print.spaced(["unit", "fromKw", "expr"]),
  week_expr: (print) => print(["weekKw", "args"]),
};
