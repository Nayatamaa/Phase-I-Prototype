from fastapi import FastAPI
import subprocess
import json
import re
import os

app = FastAPI()

@app.post("/generate-url")
async def generate_url(body: dict):
    icp = body.get("icp_description", "")
    result = subprocess.run(
        ["npx", "playwright", "test", "evaboot.spec.ts", "--project=chromium"],
        capture_output=True,
        text=True,
        cwd=os.path.dirname(os.path.abspath(__file__)),
        env={**os.environ, "ICP_DESCRIPTION": icp},
        timeout=180
    )
    match = re.search(r'\{"sales_nav_url":".*?"\}', result.stdout)
    if match:
        return json.loads(match.group())
    return {"error": "URL not generated", "stdout": result.stdout, "stderr": result.stderr}
