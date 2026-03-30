package main

import (
    "testing"
)

// Hàm kiểm thử đơn giản
func TestExample(t *testing.T) {
    if 1+1 != 2 {
        t.Errorf("Expected 1 + 1 to equal 2, but got %d", 1+1)
    }
}