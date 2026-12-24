float random(vec2 co) { return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453); }

float noise(vec2 st) {
    vec2 i = floor(st), f = fract(st);
    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

float fbm(vec2 st) {
    float v = 0.0, a = 0.5;
    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
    for (int i = 0; i < 5; ++i) {
        v += a * noise(st);
        st = rot * st * 2.0 + vec2(100.0);
        a *= 0.5;
    }
    return v;
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    vec2 st = fragCoord / iResolution.xy * 3.0;

    vec2 q = vec2(fbm(st), fbm(st + vec2(1.0)));
    vec2 r = vec2(fbm(st + q + vec2(1.7, 9.2) + 0.15 * iTime),
                  fbm(st + q + vec2(8.3, 2.8) + 0.126 * iTime));
    float f = fbm(st + r);

    vec3 color = mix(vec3(0.102, 0.620, 0.667), vec3(0.667, 0.667, 0.498), clamp(f * f * 4.0, 0.0, 1.0));
    color = mix(color, vec3(0.0, 0.0, 0.165), clamp(length(q), 0.0, 1.0));
    color = mix(color, vec3(0.667, 1.0, 1.0), clamp(r.x, 0.0, 1.0));
    fragColor = vec4((f * f * f + 0.6 * f * f + 0.5 * f) * color, 1.0);
}
