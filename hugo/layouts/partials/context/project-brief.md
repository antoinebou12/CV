{{- /* One project page as Markdown: GitHub facts, then the page text. Expects a project note page. */ -}}
{{- $fr := eq .Lang "fr" -}}
{{- with index hugo.Data.project_facts.repositories (.Params.repository_note | default "") }}
- {{ if $fr }}Dépôt{{ else }}Repository{{ end }}: {{ .url }}
- {{ if $fr }}Créé{{ else }}Created{{ end }}: {{ .created }}. {{ if $fr }}Dernière activité{{ else }}Last activity{{ end }}: {{ .pushed }}{{ if .archived }} ({{ if $fr }}archivé{{ else }}archived{{ end }}){{ end }}{{ with .fork_of }}. {{ if $fr }}Fork de{{ else }}Fork of{{ end }} {{ . }}{{ end }}
- {{ if $fr }}Commits : {{ else }}Commits: {{ end }}{{ .commits }}. {{ if $fr }}Étoiles : {{ else }}Stars: {{ end }}{{ .stars }}. {{ if $fr }}Licence : {{ else }}License: {{ end }}{{ .license | default "-" }}
- {{ if $fr }}Langages : {{ else }}Languages: {{ end }}{{ range $k, $l := .languages }}{{ if $k }}, {{ end }}{{ index $l 0 }} {{ index $l 1 }}%{{ end }}
{{- end }}

{{ partial "context/body.md" . }}
