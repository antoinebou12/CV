vec3 calculateColor(vec2 uv, float time) {
    float angle = time * 0.2;
    uv = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * uv;

    float goldenAngle = radians(137.508);   // never used
    float r = length(uv) * 8.0;
    float theta = atan(uv.y, uv.x);
    float z = mod(r, 10.0);
    float phi = mod(theta, 2.0 * 3.14);

    // "prime-like" points: random noise, no prime test
    float primeEffect = step(0.5, fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453));

    vec3 primeColor = mix(vec3(0.9, 1.0, 0.7), vec3(0.1, 0.0, 0.6), abs(sin(z) + cos(phi)));
    vec3 col = primeEffect == 1.0 ? primeColor : vec3(0.3, 0.5, 0.7);
    return col * (primeEffect * 0.5 + 0.5);
}

vec3 aces_tonemap(vec3 color) {
    mat3 m1 = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777);
    mat3 m2 = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);
    vec3 v = m1 * color;
    vec3 a = v * (v + 0.0245786) - 0.000090537;
    vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
    return pow(clamp(m2 * (a / b), 0.0, 1.0), vec3(1.0 / 2.2));
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < 9; i++) {
        vec2 offset = (vec2(i % 3, i / 3) - 1.0) / 3.0;
        vec2 uv = (fragCoord + offset - 0.5 * iResolution.xy) / iResolution.y;
        uv *= 50.0 * iTime * 0.01;
        sum += aces_tonemap(calculateColor(uv, (iMouse.x / iResolution.x) * 10.0));
    }
    fragColor = vec4(sum / 9.0, 1.0);
}
