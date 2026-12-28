using System.Globalization;
using ExcelDataReader;

namespace RandomName.Services;

public static class ExcelNameReader
{
    /// <summary>
    /// Reads the first sheet. The first non-empty row is the header; every later non-empty row
    /// becomes one entry, with its cells joined by ", ".
    /// </summary>
    public static List<string> Read(Stream stream)
    {
        using var reader = ExcelReaderFactory.CreateReader(stream);
        var entries = new List<string>();
        var headerSkipped = false;

        while (reader.Read())
        {
            var cells = Enumerable.Range(0, reader.FieldCount)
                .Select(i => Format(reader.GetValue(i)))
                .Where(text => text.Length > 0);
            var entry = string.Join(", ", cells);

            if (entry.Length == 0) continue;
            if (headerSkipped) entries.Add(entry);
            headerSkipped = true;
        }

        return entries;
    }

    private static string Format(object? value) => value switch
    {
        null => "",
        DateTime date => date.ToString(
            date.TimeOfDay == TimeSpan.Zero ? "yyyy-MM-dd" : "yyyy-MM-dd HH:mm", CultureInfo.InvariantCulture),
        _ => Convert.ToString(value, CultureInfo.InvariantCulture)?.Trim() ?? "",
    };
}
