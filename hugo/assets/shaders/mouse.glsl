// A warp you can push around, written for this page.
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { float v = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6); for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p; a *= 0.5; } return v; }

float height(vec2 p, out vec2 warp) {
    vec2 a = vec2(fbm(p + 0.05 * iTime), fbm(p + vec2(5.2, 1.3)));
    warp = vec2(fbm(p + 3.0 * a + vec2(1.7, 9.2)), fbm(p + 3.0 * a + vec2(8.3, 2.8) - 0.06 * iTime));
    return fbm(p + 2.6 * warp);
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    vec2 p = fragCoord / iResolution.y * 2.2;
    vec2 m = iMouse.x > 0.0 ? iMouse.xy / iResolution.y * 2.2 : vec2(1.9, 1.1);
    vec2 away = p - m;
    p -= away * exp(-dot(away, away) * 3.0) * 0.8;   // the pointer pulls the pattern in

    vec2 warp, unused;
    float e = 2.2 / iResolution.y, f = height(p, warp);
    vec3 n = normalize(vec3(f - height(p + vec2(e, 0), unused), f - height(p + vec2(0, e), unused), e * 1.6));

    vec3 col = mix(vec3(0.05, 0.16, 0.21), vec3(0.16, 0.50, 0.48), smoothstep(0.2, 0.7, f));
    col = mix(col, vec3(0.93, 0.89, 0.80), smoothstep(0.45, 0.85, warp.x));
    col = mix(col, vec3(0.78, 0.33, 0.14), smoothstep(0.55, 0.80, warp.y) * 0.85);
    col *= 0.62 + 0.55 * max(dot(n, normalize(vec3(0.6, 0.5, 0.65))), 0.0);
    fragColor = vec4(col, 1.0);
}
