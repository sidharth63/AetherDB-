import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import TableCard from "./TableCard";
import schemaService from "../../services/schemaService";

export default function SchemaTables() {
  const [tables, setTables] = useState([]);

  useEffect(() => {
    loadSchema();
  }, []);

  async function loadSchema() {
    try {
      const { data } = await schemaService.getSchema("demo.db");

      const formattedTables = data.schema.tables.map((table) => ({
        name: table.table_name,
        rows: "-",
        columns: table.columns.map((column) => ({
          name: column.name,
          type: column.type,
          nullable: column.nullable,
          primaryKey: column.primary_key,
          foreignKey: false,
        })),
      }));

      setTables(formattedTables);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {tables.map((table, index) => (
        <motion.div
          key={table.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.08 }}
        >
          <TableCard table={table} />
        </motion.div>
      ))}
    </motion.div>
  );
}