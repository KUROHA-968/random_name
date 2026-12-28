namespace RandomName.Services;

/// <summary>
/// Wheel angles in degrees, clockwise from the pointer at the top.
/// Segment i covers i * size to (i + 1) * size when the wheel is at rotation 0.
/// </summary>
public static class WheelGeometry
{
    public static double SegmentSize(int count) => 360.0 / count;

    /// <summary>
    /// Returns the rotation, always forward from <paramref name="current"/>, that stops segment
    /// <paramref name="index"/> under the pointer. <paramref name="position"/> (0 to 1) is where
    /// inside the segment the pointer lands.
    /// </summary>
    public static double RotationFor(int index, int count, double current, double position, int fullTurns)
    {
        // Turning the wheel clockwise by R brings the point at angle 360 - R to the top.
        var target = 360 - (index + position) * SegmentSize(count);
        var forward = ((target - current) % 360 + 360) % 360;
        return current + fullTurns * 360 + forward;
    }

    public static (double X, double Y) PointAt(double angle, double radius)
    {
        var radians = angle * Math.PI / 180;
        return (radius * Math.Sin(radians), -radius * Math.Cos(radians));
    }
}
