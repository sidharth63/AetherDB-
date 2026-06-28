class InsightService:
    @staticmethod
    def generate_summary(data):
        if not data:
            return {
                "rows": 0,
                "summary": "No data found."
            }

        return {
            "rows": len(data),
            "summary": f"Retrieved {len(data)} records successfully."
        }