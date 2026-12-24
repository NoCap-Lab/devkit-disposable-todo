# Disposable DevKit Todo App

This deliberately small repository is used to validate DevKit workflows in a
safe local Git project. It has no external dependencies and contains a tiny
todo domain model with Node's built-in test runner.

The repository is disposable. Its local `origin` is a bare Git repository in
the sibling `remote.git` directory, and no GitHub repository or external pull
request is created by the test run.
