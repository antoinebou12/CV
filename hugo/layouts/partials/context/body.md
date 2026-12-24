{{- $fr := eq .Lang "fr" -}}
{{- /* Article body: resolve ref/relref shortcodes to URLs, turn figures into images, drop other shortcodes. */ -}}
{{- $raw := .RawContent -}}
{{- /* Bundle files are published once, under the English page: relative links point there. */ -}}
{{- $owner := . -}}
{{- range .AllTranslations }}{{ if eq .Lang "en" }}{{ $owner = . }}{{ end }}{{ end -}}
{{- /* A page that exists only in French owns its files, but they are still published once, elsewhere. */ -}}
{{- $base := $owner.Permalink -}}
{{- if eq $owner.Lang "fr" }}{{ with .Resources.GetMatch "images/*" }}{{ $base = strings.TrimSuffix .Name .Permalink }}{{ end }}{{ end -}}
{{- range findRE `\{\{<\s*(?:rel)?ref\s+"[^"]+"\s*>\}\}` $raw -}}
  {{- $target := replaceRE `\{\{<\s*(?:rel)?ref\s+"([^"]+)"\s*>\}\}` "$1" . -}}
  {{- $url := "" -}}
  {{- with $.GetPage $target }}{{ $url = .Permalink }}{{ else }}{{ with site.GetPage $target }}{{ $url = .Permalink }}{{ end }}{{ end -}}
  {{- $raw = replace $raw . $url -}}
{{- end -}}
{{- $raw = replaceRE `\{\{<\s*figure\s+[^>]*?src="([^"]+)"[^>]*?alt="([^"]*)"[^>]*>\}\}` (printf "![$2](%s$1)" $base) $raw -}}
{{- $raw = replaceRE `\{\{<\s*figure\s+[^>]*?src="([^"]+)"[^>]*>\}\}` (printf "![](%s$1)" $base) $raw -}}
{{- $raw = replaceRE `\]\(\./` (printf "](%s" $base) $raw -}}
{{- $raw = replaceRE `\]\(((?:images|slides|models|workflows|files|assets)/)` (printf "](%s$1" $base) $raw -}}
{{- /* Sequences and code walkthroughs stay readable as text. */ -}}
{{- if or .Params.docs (.HasShortcode "diagram") (.HasShortcode "sequence") (.HasShortcode "walk") -}}
  {{- $raw = replaceRE `\{\{<\s*sequence(?:\s+title="([^"]*)")?\s*>\}\}` "**$1**\n\n```text" $raw -}}
  {{- $raw = replaceRE `\{\{<\s*walk\s+lang="([^"]*)"\s+file="([^"]*)"\s+url="([^"]*)"\s*>\}\}` "[$2]($3)\n\n```$1" $raw -}}
  {{- $raw = replaceRE `\{\{<\s*walk\s+lang="([^"]*)"\s+file="([^"]*)"\s*>\}\}` "$2\n\n```$1" $raw -}}
  {{- $raw = replaceRE `\n===\n` "\n```\n\n" $raw -}}
  {{- $raw = replaceRE `(?m)^(\d+(?:-\d+)?)\s*\|\s*` (cond $fr "- Lignes $1 : " "- Lines $1: ") $raw -}}
  {{- $raw = replaceRE `\{\{<\s*/sequence\s*>\}\}` "```" $raw -}}
  {{- $raw = replaceRE `\{\{<\s*diagram\s+"[^"]*"\s+"([^"]*)"\s*>\}\}` (cond $fr "*Schéma : $1*" "*Diagram: $1*") $raw -}}
{{- end -}}
{{- $raw = replaceRE `(?s)\{\{<[^>]*?>\}\}` "" $raw -}}
{{- $raw = replaceRE `(?s)\{\{%[^%]*?%\}\}` "" $raw -}}
{{- $raw = replace $raw "<!--more-->" "" -}}
{{- $raw = replaceRE `\n{3,}` "\n\n" $raw }}

{{ $raw | strings.TrimSpace }}
