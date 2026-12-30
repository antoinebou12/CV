{{- /* Markdown view of the travels page: every trip and place from data/travels.yaml. */ -}}
{{- $fr := eq .Lang "fr" -}}{{- $i := cond $fr 1 0 -}}{{- $data := hugo.Data.travels -}}
# {{ .Title | plainify }}

> {{ .Description | plainify }}

- {{ if $fr }}Page HTML{{ else }}HTML page{{ end }}: {{ .Permalink }}
- {{ if $fr }}Langue{{ else }}Language{{ end }}: {{ .Lang }}
{{- range .Translations }}
- {{ if $fr }}Traduction{{ else }}Translation{{ end }} ({{ .Lang }}): {{ .Permalink }}index.md
{{- end }}
{{ range $data.trips }}
## {{ index .title $i }}{{ with .year }} ({{ . }}){{ end }}

{{ range .stops }}- {{ index .name $i }}, {{ index (index $data.countries .country) $i }}{{ if $fr }} : {{ else }}: {{ end }}{{ index .text $i }}
{{ end }}{{ end }}
