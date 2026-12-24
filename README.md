# Disposable DevKit Todo App

This deliberately small repository is used to validate DevKit workflows in a
safe local Git project. It has no external dependencies and contains a tiny
todo domain model with Node's built-in test runner.

The repository is disposable but public for transparent end-to-end testing:
[NoCap-Lab/devkit-disposable-todo](https://github.com/NoCap-Lab/devkit-disposable-todo).
The local bare `origin` remains available for isolated Git tests, while the
`github` remote is used for real GitHub branch and pull-request validation.
