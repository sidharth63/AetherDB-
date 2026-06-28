import api from "../api/axios";

const schemaService = {
  getSchema(databaseName) {
    return api.get(`/database/schema/${databaseName}`);
  },
};

export default schemaService;