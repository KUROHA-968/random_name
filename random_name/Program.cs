using System.Text;
using Microsoft.AspNetCore.Components.WebAssembly.Hosting;
using RandomName;

// Legacy .xls files use Windows code pages, which .NET does not register by default.
Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);

var builder = WebAssemblyHostBuilder.CreateDefault(args);
builder.RootComponents.Add<App>("#app");

await builder.Build().RunAsync();
