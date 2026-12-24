void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    vec2 uv = (fragCoord - 0.5 * iResolution.xy) / iResolution.y;
    float offset = iTime * 0.2;
    float r = length(uv) * 0.9;
    float theta = atan(uv.y, uv.x) * degrees(1.0);   // degrees
    theta += 360.0 * offset;

    float pattern = mod(floor(theta / 360.0), 2.0);
    // cos() expects radians, but theta is in degrees: that makes the thin rays
    pattern *= step(0.5, abs(sin(r - offset) * cos(theta - offset)));

    vec3 col = mix(vec3(0.2, 0.3, 0.6), vec3(0.8, 0.7, 0.4), pattern);
    fragColor = vec4(col, 1.0);
}
