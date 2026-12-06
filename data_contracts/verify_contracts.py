"""Run the data-integrity verifier; contract rules and game rules belong in TypeScript.

Usage remains: python data_contracts/verify_contracts.py
Focused check: append ContractTests.test_schema_and_fixture_links
The implementation and typed tests live in verification/. VS Code can keep
launching this file; place schema/validation breakpoints in those modules.
"""
from verification.runner import main


if __name__ == "__main__":
    main()
