import api from "../api/axios";

const databaseService = {
  uploadDatabase(file) {
    const formData = new FormData();
    formData.append("file", file);

    return api.post("/database/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  getSchema(databaseName) {
    return api.get(`/database/schema/${databaseName}`);
  },

  runQuery(databaseName, query) {
    return api.post(`/database/query/${databaseName}`, {
      query,
    });
  },

  getHistory() {
    return api.get("/database/history");
  },
};

export default databaseService;