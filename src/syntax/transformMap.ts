import { Node } from "sql-parser-cst";
import { CstToDocMap } from "../CstToDocMap";
import { aliasMap } from "./alias";
import { alterActionMap } from "./alter_action";
import { alterTableMap } from "./alter_table";
import { analyzeMap } from "./analyze";
import { baseMap } from "./base";
import { castMap } from "./cast";
import { commentMap } from "./comment";
import { constraintMap } from "./constraint";
import { createTableMap } from "./create_table";
import { dataTypeMap } from "./data_type";
import { dclMap } from "./dcl";
import { deleteMap } from "./delete";
import { doMap } from "./do";
import { domainMap } from "./domain";
import { dropTableMap } from "./drop_table";
import { explainMap } from "./explain";
import { exprMap } from "./expr";
import { extensionMap } from "./extension";
import { frameMap } from "./frame";
import { funcCallMap } from "./func_call";
import { functionMap } from "./function";
import { indexMap } from "./index";
import { insertMap } from "./insert";
import { literalMap } from "./literal";
import { mergeMap } from "./merge";
import { otherClausesMap } from "./other_clauses";
import { renameTableMap } from "./rename_table";
import { roleMap } from "./role";
import { parameterMap } from "./parameter";
import { policyMap } from "./policy";
import { preparedStatementsMap } from "./prepared_statements";
import { proceduralLanguageMap } from "./procedural_language";
import { procedureMap } from "./procedure";
import { procClauseMap } from "./proc_clause";
import { programMap } from "./program";
import { publicationMap } from "./publication";
import { schemaMap } from "./schema";
import { selectMap } from "./select";
import { sequenceMap } from "./sequence";
import { subscriptionMap } from "./subscription";
import { transactionMap } from "./transaction";
import { triggerMap } from "./trigger";
import { truncateMap } from "./truncate";
import { typeMap } from "./type";
import { updateMap } from "./update";
import { vacuumMap } from "./vacuum";
import { viewMap } from "./view";

import { bigqueryMap } from "./dialects/bigquery";
import { mysqlMap } from "./dialects/mysql";
import { sqliteMap } from "./dialects/sqlite";
import { postgresqlMap } from "./dialects/postgresql";

export const transformMap: Partial<CstToDocMap<Node>> = {
  ...aliasMap,
  ...alterActionMap,
  ...alterTableMap,
  ...analyzeMap,
  ...baseMap,
  ...castMap,
  ...commentMap,
  ...constraintMap,
  ...createTableMap,
  ...dataTypeMap,
  ...dclMap,
  ...deleteMap,
  ...doMap,
  ...domainMap,
  ...dropTableMap,
  ...explainMap,
  ...exprMap,
  ...extensionMap,
  ...frameMap,
  ...funcCallMap,
  ...functionMap,
  ...indexMap,
  ...insertMap,
  ...literalMap,
  ...mergeMap,
  ...otherClausesMap,
  ...parameterMap,
  ...policyMap,
  ...preparedStatementsMap,
  ...procClauseMap,
  ...proceduralLanguageMap,
  ...procedureMap,
  ...programMap,
  ...publicationMap,
  ...renameTableMap,
  ...roleMap,
  ...schemaMap,
  ...selectMap,
  ...sequenceMap,
  ...subscriptionMap,
  ...transactionMap,
  ...triggerMap,
  ...truncateMap,
  ...typeMap,
  ...updateMap,
  ...vacuumMap,
  ...viewMap,

  ...bigqueryMap,
  ...mysqlMap,
  ...postgresqlMap,
  ...sqliteMap,
};
