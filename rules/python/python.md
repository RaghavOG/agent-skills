# Python
- Python 3.11+, type hints everywhere public; run `ruff` and `mypy`/`pyright`.
- `pathlib` over `os.path`; f-strings; dataclasses or pydantic models over dicts.
- No bare `except:`; catch specific exceptions; `raise ... from e`.
- Dependencies in `pyproject.toml`, locked (uv/poetry). Virtual env always.
- Config via pydantic-settings; no secrets in code.
- FastAPI: pydantic request/response models, dependency injection, async I/O only in
  async routes.
- Tests: pytest, fixtures over setup code, `tmp_path`, mock network.
