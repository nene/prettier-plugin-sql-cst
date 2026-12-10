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

  // trim(BOTH chars FROM expr)
  trim_func_args: (print) =>
    print.spaced(["modifierKw", "arg1", "fromKw", "args"]),

  // subsring(text FROM int FOR int)
  substring_func_args: (print) => print.spaced(["arg", "clauses"]),
  substring_func_from_arg: (print) => print.spaced(["fromKw", "from"]),
  substring_func_for_arg: (print) => print.spaced(["forKw", "for"]),
  substring_func_similar_arg: (print) => print.spaced(["similarKw", "similar"]),
  substring_func_escape_arg: (print) => print.spaced(["escapeKw", "escape"]),

  // position(expr IN expr)
  position_func_args: (print) => print.spaced(["substring", "inKw", "string"]),

  // overlay(text PLACING text FROM int FOR int)
  overlay_func_args: (print) =>
    print.spaced(["string", "placingKw", "placing", "fromKw", "from", "for"]),
  overlay_func_for_arg: (print) => print.spaced(["forKw", "for"]),
};
