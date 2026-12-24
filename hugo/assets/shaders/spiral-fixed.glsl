// The real thing: point n sits at angle n * 137.508 degrees and radius sqrt(n).
bool isPrime(int n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 == 0) return false;
    for (int d = 3; d * d <= n; d += 2) if (n % d == 0) return false;
    return true;
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    vec2 uv = (fragCoord - 0.5 * iResolution.xy) / iResolution.y * 44.0;
    float turn = 0.05 * iTime;
    uv = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * uv;

    float golden = radians(137.508) + 0.0006 * (iMouse.x / iResolution.x - 0.5) * step(1.0, iMouse.x);
    float r = length(uv), best = 1e9;
    int hit = 0;
    // Only the points whose radius is close to this pixel can be the nearest one.
    int from = int(max(0.0, (r - 1.6) * (r - 1.6))), to = int((r + 1.6) * (r + 1.6));
    for (int n = from; n <= to; n++) {
        float a = float(n) * golden;
        float d = length(uv - sqrt(float(n)) * vec2(cos(a), sin(a)));
        if (d < best) { best = d; hit = n; }
    }

    float aa = fwidth(uv.x) * 1.5;
    bool prime = isPrime(hit);
    float dot_ = smoothstep(aa, -aa, best - (prime ? 0.72 : 0.36));
    vec3 col = prime ? vec3(1.0, 0.72, 0.35) : vec3(0.20, 0.42, 0.50);
    fragColor = vec4(mix(vec3(0.05, 0.11, 0.16), col, dot_), 1.0);
}
