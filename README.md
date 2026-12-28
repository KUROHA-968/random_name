# random_name

Random name picker: upload an Excel file, spin the wheel, and get a random entry.
Written in C# with Blazor WebAssembly. Everything runs in the browser, so the file is never uploaded to a server.

Live site: https://kuroha-968.github.io/random_name/

## Run

Needs the [.NET 10 SDK](https://dotnet.microsoft.com/download).

```bash
cd random_name
dotnet run
```

Then open http://localhost:5178.

## Excel format

The first sheet of an `.xlsx` or `.xls` file is used. The first row is the header, and each row after it becomes one
entry on the wheel.

## Publish

`dotnet publish -c Release` writes a static site to `bin/Release/net10.0/publish/wwwroot`, ready for any static host.

Pushing to `main` deploys to GitHub Pages through `.github/workflows/pages.yml`. In the repository's Settings > Pages,
**Source** must be set to **GitHub Actions**.
