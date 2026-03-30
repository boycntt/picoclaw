package providers

import (
	"encoding/json"
	"strings"
)

// extractToolCallsFromText parses tool call JSON from response text.
// Both ClaudeCliProvider and CodexCliProvider use this to extract
// tool calls that the model outputs in its response text.
// extractToolCallsFromText parses tool call JSON from response text.
// It supports both wrapped format {"tool_calls": [...]} and single format {"name": "...", "arguments": {...}}.
func ExtractToolCallsFromText(text string) []ToolCall {
	var result []ToolCall
	pos := 0

	for {
		start := strings.Index(text[pos:], "{")
		if start == -1 {
			break
		}
		start += pos
		end := findMatchingBrace(text, start)
		if end <= start {
			pos = start + 1
			continue
		}

		jsonStr := text[start:end]
		var data map[string]any
		if err := json.Unmarshal([]byte(jsonStr), &data); err != nil {
			pos = start + 1
			continue
		}

		// 1. Try wrapped format: {"tool_calls": [...]}
		if rawTCs, ok := data["tool_calls"].([]any); ok {
			for _, rawTC := range rawTCs {
				if tcMap, ok := rawTC.(map[string]any); ok {
					tc := mapToToolCall(tcMap)
					if tc.Name != "" || (tc.Function != nil && tc.Function.Name != "") {
						result = append(result, NormalizeToolCall(tc))
					}
				}
			}
			pos = end
			continue
		}

		// 2. Try single format: {"name": "...", "arguments": ...} or {"function": {"name": "...", "arguments": ...}}
		tc := mapToToolCall(data)
		if tc.Name != "" || (tc.Function != nil && tc.Function.Name != "") {
			result = append(result, NormalizeToolCall(tc))
			pos = end
			continue
		}

		pos = start + 1
	}

	return result
}

// mapToToolCall manually maps a JSON map to a ToolCall struct, 
// bypassing Go's json:"-" tags and supporting various formats.
func mapToToolCall(m map[string]any) ToolCall {
	var tc ToolCall
	
	// Try top-level name/arguments (Common in models like Qwen/Llama)
	if name, ok := m["name"].(string); ok {
		tc.Name = name
		if args := m["arguments"]; args != nil {
			if argStr, ok := args.(string); ok {
				tc.Arguments = make(map[string]any)
				json.Unmarshal([]byte(argStr), &tc.Arguments)
			} else if argMap, ok := args.(map[string]any); ok {
				tc.Arguments = argMap
			}
		}
	} else if funcObj, ok := m["function"].(map[string]any); ok {
		// Try OpenAI-style nested function
		if name, ok := funcObj["name"].(string); ok {
			tc.Name = name
			if args, ok := funcObj["arguments"].(string); ok {
				tc.Arguments = make(map[string]any)
				json.Unmarshal([]byte(args), &tc.Arguments)
			} else if argMap, ok := funcObj["arguments"].(map[string]any); ok {
				tc.Arguments = argMap
			}
		}
	}

	if id, ok := m["id"].(string); ok {
		tc.ID = id
	}
	if Type, ok := m["type"].(string); ok {
		tc.Type = Type
	}

	return tc
}

// stripToolCallsFromText removes tool call JSON from response text.
func StripToolCallsFromText(text string) string {
	for {
		start := strings.Index(text, "{")
		if start == -1 {
			break
		}
		end := findMatchingBrace(text, start)
		if end <= start {
			break
		}

		jsonStr := text[start:end]
		var data map[string]any
		var isTool bool
		if err := json.Unmarshal([]byte(jsonStr), &data); err == nil {
			// Check if it looks like a tool call
			if _, ok := data["tool_calls"].([]any); ok {
				isTool = true
			} else if name, ok := data["name"].(string); ok && name != "" && data["arguments"] != nil {
				isTool = true
			} else if fn, ok := data["function"].(map[string]any); ok && fn["name"] != nil {
				isTool = true
			}
		}

		if isTool {
			before := text[:start]
			after := text[end:]
			// Strip code block markers
			for _, marker := range []string{"```json", "```"} {
				if strings.HasSuffix(strings.TrimSpace(before), marker) {
					before = strings.TrimRight(strings.TrimSpace(before), marker)
					if strings.HasPrefix(strings.TrimSpace(after), "```") {
						after = strings.TrimLeft(strings.TrimSpace(after), "```")
					}
					break
				}
			}
			text = strings.TrimSpace(before + after)
		} else {
			// Stop at first non-tool brace to avoid stripping legitimate JSON content
			break 
		}
	}
	return text
}

// findMatchingBrace finds the index after the closing brace matching the opening brace at pos.
func findMatchingBrace(text string, pos int) int {
	depth := 0
	inString := false
	escaped := false

	for i := pos; i < len(text); i++ {
		char := text[i]

		if inString {
			if escaped {
				escaped = false
			} else if char == '\\' {
				escaped = true
			} else if char == '"' {
				inString = false
			}
			continue
		}

		if char == '"' {
			inString = true
		} else if char == '{' {
			depth++
		} else if char == '}' {
			depth--
			if depth == 0 {
				return i + 1
			}
		}
	}
	return pos
}
