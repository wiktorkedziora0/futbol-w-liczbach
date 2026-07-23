$ErrorActionPreference = "Stop"

python src\pipeline.py
python -m unittest discover -s tests -v
python src\analyze.py

Write-Host "Analysis reproduced. Results: data\processed, charts: visualizations."
