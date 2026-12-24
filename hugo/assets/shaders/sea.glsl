// A small night sea written for this page.
mat2 rot(float a) { return mat2(cos(a), sin(a), -sin(a), cos(a)); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.545); }
float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = rot(0.6) * p * 2.0; a *= 0.5; } return v; }

float sea(vec2 p, int octaves) {
    float h = 0.0, a = 0.42, f = 0.55;
    vec2 d = vec2(1.0, 0.0);
    for (int i = 0; i < octaves; i++) {
        d = rot(1.9) * d;
        float x = dot(p, d) * f + iTime * 1.1 * sqrt(f) + float(i);
        h += a * pow(0.5 + 0.5 * sin(x), 2.0);
        p += d * cos(x) * a * 0.35;
        a *= 0.56; f *= 1.75;
    }
    return h - 0.55;
}

vec3 sky(vec3 d) {
    float up = max(d.y, 0.0);
    vec3 c = mix(vec3(0.20, 0.36, 0.42), vec3(0.02, 0.05, 0.11), pow(up, 0.45));
    vec2 s = d.xz / (up + 0.25) * 34.0, cell = floor(s);
    float h = hash(cell);
    vec2 at = 0.3 + 0.4 * vec2(hash(cell + 7.0), hash(cell + 13.0));
    c += step(0.86, h) * smoothstep(0.11, 0.0, length(fract(s) - at)) * (0.6 + 0.4 * sin(iTime * 2.0 + h * 90.0)) * smoothstep(0.02, 0.2, up);
    float m = dot(d, normalize(vec3(0.35, 0.30, -1.0)));
    return c + vec3(1.0, 0.92, 0.78) * (smoothstep(0.9988, 0.9992, m) + 0.18 * pow(max(m, 0.0), 220.0));
}

vec4 globe(int i) {
    vec3 c = i == 0 ? vec3(-1.7, 0.0, -5.6) : i == 1 ? vec3(0.7, 0.0, -4.4) : vec3(2.9, 0.0, -7.2);
    c.y = sea(c.xz, 3) + 0.30;
    return vec4(c, i == 1 ? 0.55 : 0.75);
}
float hitGlobe(vec3 o, vec3 d, vec4 s) { vec3 q = o - s.xyz; float b = dot(q, d), k = b * b - dot(q, q) + s.w * s.w; return k < 0.0 ? -1.0 : -b - sqrt(k); }
vec3 glow(vec3 n, float i) {
    float f = fbm(n.xy * 2.2 + fbm(n.yz * 2.0 + 0.2 * iTime + i * 9.0) * 1.6);
    return mix(vec3(0.05, 0.30, 0.36), vec3(1.0, 0.62, 0.32), smoothstep(0.3, 0.72, f)) * (0.55 + 0.75 * f);
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    vec2 uv = (fragCoord - 0.5 * iResolution.xy) / iResolution.y;
    vec3 o = vec3(0.0, 1.25, 0.0), d = normalize(vec3(uv, -1.35));
    float look = (iMouse.x / iResolution.x - 0.5) * 0.7 * step(1.0, iMouse.x);
    d.xz = rot(look) * d.xz;

    float tSea = 1e9, tBall = 1e9; int which = 0;
    if (d.y < -0.004) {
        float near = max((o.y - 0.75) / -d.y, 0.0), far = (o.y + 0.6) / -d.y, t = near;
        for (int i = 0; i < 36; i++) { vec3 p = o + d * t; float gap = p.y - sea(p.xz, 5); if (gap < 0.002 * t || t > far) break; t += gap * 0.7; }
        tSea = min(t, far);
    }
    for (int i = 0; i < 3; i++) { float t = hitGlobe(o, d, globe(i)); if (t > 0.0 && t < tBall) { tBall = t; which = i; } }

    vec3 col = sky(d);
    if (tBall < tSea) {
        vec4 g = globe(which); vec3 n = normalize(o + d * tBall - g.xyz);
        col = glow(n, float(which)) + sky(reflect(d, n)) * pow(1.0 - max(dot(n, -d), 0.0), 3.0);
    } else if (tSea < 1e8) {
        vec3 p = o + d * tSea; float e = 0.004 + 0.0025 * tSea, h = sea(p.xz, 9);
        vec3 n = normalize(vec3(h - sea(p.xz + vec2(e, 0), 9), e, h - sea(p.xz + vec2(0, e), 9)));
        vec3 r = reflect(d, n); r.y = abs(r.y);
        float fresnel = 0.04 + 0.96 * pow(1.0 - max(dot(n, -d), 0.0), 5.0);
        vec3 mirror = sky(r);
        for (int i = 0; i < 3; i++) { vec4 g = globe(i); float t = hitGlobe(p, r, g); if (t > 0.0) mirror = glow(normalize(p + r * t - g.xyz), float(i)); }
        vec3 deep = mix(vec3(0.01, 0.05, 0.08), vec3(0.03, 0.20, 0.22), smoothstep(-0.5, 0.5, h));
        for (int i = 0; i < 3; i++) { vec4 g = globe(i); deep += vec3(1.0, 0.55, 0.28) * 0.07 / (0.4 + dot(p - g.xyz, p - g.xyz)); }
        col = mix(mix(deep, mirror, fresnel), sky(vec3(d.x, 0.02, d.z)), smoothstep(8.0, 60.0, tSea));
    }
    fragColor = vec4(pow(col, vec3(0.75)), 1.0);
}
