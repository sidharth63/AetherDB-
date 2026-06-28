class ChartService:
    @staticmethod
    def prepare_chart_data(data):
        if not data:
            return {
                "labels": [],
                "values": []
            }

        first_row = data[0]

        if isinstance(first_row, dict):
            labels = list(first_row.keys())
            values = list(first_row.values())
        else:
            labels = []
            values = []

        return {
            "labels": labels,
            "values": values
        }