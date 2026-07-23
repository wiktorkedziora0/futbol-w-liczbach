$ErrorActionPreference = "Stop"

python src\pipeline.py
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
python -m unittest discover -s tests -v
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
python src\analyze.py
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "Analysis reproduced. Results: data\processed, charts: visualizations."
