from app.tools.get_schema import get_schema
from app.services.llm_service import llm_service


class DBAgent:

    def chat(self, message: str):

        prompt = f"""
You are AetherDB AI.

User Question:
{message}

Available Tool:
get_schema()

If the user asks about:
- tables
- columns
- schema
- database structure

Use get_schema().
Otherwise answer normally.
"""

        lower = message.lower()

        if any(word in lower for word in [
            "table",
            "tables",
            "schema",
            "column",
            "columns",
            "database"
        ]):

            schema = get_schema()

            prompt += f"""

Database Schema:

{schema}

Answer the user's question using the schema.
"""

        return llm_service.generate(prompt)


db_agent = DBAgent()